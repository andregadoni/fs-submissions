process.env.SECRET = process.env.SECRET || 'test-secret'

const { test, describe, before, after, beforeEach } = require('node:test')
const assert = require('node:assert/strict')
const mongoose = require('mongoose')
const supertest = require('supertest')

const helper = require('./test_helper')
const Blog = require('../models/blog')
const User = require('../models/user')

let api
let token

before(async () => {
  await helper.initTestDb()
  api = supertest(require('../app'))
})

after(async () => {
  await mongoose.connection.close()
  await helper.stopTestDb()
})

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  await Blog.insertMany(helper.initialBlogs)
  await helper.createRootUser()

  token = await helper.login(api, helper.rootUser.username, helper.rootUser.password)
})

const authHeader = (aToken) => `Bearer ${aToken}`

describe('when there are initially some blogs saved', () => {
  // 4.8: Blog List Tests, step 1
  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')
    assert.equal(response.body.length, helper.initialBlogs.length)
  })

  // 4.9: Blog List Tests, step 2
  test('the unique identifier of a blog is named id', async () => {
    const response = await api.get('/api/blogs')

    assert.ok(response.body.length > 0)
    response.body.forEach((blog) => {
      assert.ok(blog.id, 'blog does not have an id property')
      assert.ok(!blog._id, 'blog still has an _id property')
    })
  })

  // 4.22: fetching all blogs still works without a token
  test('a blog list can be fetched without a token', async () => {
    const response = await api.get('/api/blogs').expect(200)
    assert.equal(response.body.length, helper.initialBlogs.length)
  })
})

describe('addition of a new blog', () => {
  // 4.10: Blog List Tests, step 3
  test('a valid blog can be added with a token', async () => {
    const newBlog = {
      title: 'Browser wars',
      author: 'Brady Alderson',
      url: 'https://example.com/browser-wars',
      likes: 3,
    }

    await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.equal(blogsAtEnd.length, helper.initialBlogs.length + 1)

    const saved = blogsAtEnd.find((blog) => blog.title === newBlog.title)
    assert.ok(saved, 'the new blog was not saved to the database')
    assert.equal(saved.author, newBlog.author)
    assert.equal(saved.url, newBlog.url)
    assert.equal(saved.likes, newBlog.likes)
  })

  // 4.11*: Blog List Tests, step 4
  test('if the likes property is missing, it defaults to 0', async () => {
    const newBlog = {
      title: 'A blog without likes',
      author: 'Anonymous',
      url: 'https://example.com/no-likes',
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send(newBlog)
      .expect(201)

    assert.equal(response.body.likes, 0)

    const saved = (await helper.blogsInDb()).find(
      (blog) => blog.title === newBlog.title
    )
    assert.equal(saved.likes, 0)
  })

  // 4.12*: Blog List tests, step 5
  test('if the title is missing, the backend responds with 400', async () => {
    const newBlog = {
      author: 'Anonymous',
      url: 'https://example.com/without-title',
      likes: 1,
    }

    await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send(newBlog)
      .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.equal(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('if the url is missing, the backend responds with 400', async () => {
    const newBlog = {
      title: 'A blog without url',
      author: 'Anonymous',
      likes: 1,
    }

    await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send(newBlog)
      .expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.equal(blogsAtEnd.length, helper.initialBlogs.length)
  })

  // 4.19: Blog List Expansion, step 7 and 4.23: step 11
  test('adding a blog fails with 401 if no token is provided', async () => {
    const newBlog = {
      title: 'A blog without a token',
      author: 'Anonymous',
      url: 'https://example.com/without-token',
    }

    await api.post('/api/blogs').send(newBlog).expect(401)

    const blogsAtEnd = await helper.blogsInDb()
    assert.equal(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('adding a blog fails with 401 if the token is invalid', async () => {
    const newBlog = {
      title: 'A blog with a bad token',
      author: 'Anonymous',
      url: 'https://example.com/bad-token',
    }

    await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer not-a-valid-token')
      .send(newBlog)
      .expect(401)

    const blogsAtEnd = await helper.blogsInDb()
    assert.equal(blogsAtEnd.length, helper.initialBlogs.length)
  })

  // 4.17: Blog List Expansion, step 5
  test('the creator of a new blog is stored and returned with it', async () => {
    const newBlog = {
      title: 'Blog with a creator',
      author: 'Anonymous',
      url: 'https://example.com/with-creator',
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send(newBlog)
      .expect(201)

    assert.equal(response.body.user.username, helper.rootUser.username)
    assert.ok(response.body.user.id)

    const blogsInList = await api.get('/api/blogs')
    const saved = blogsInList.body.find(
      (blog) => blog.title === newBlog.title
    )
    assert.equal(saved.user.username, helper.rootUser.username)
  })
})

describe('deletion of a blog', () => {
  // 4.13: Blog List Expansions, step 1
  test('a blog can be deleted by its creator', async () => {
    const created = await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send({
        title: 'Blog to be deleted',
        author: 'Anonymous',
        url: 'https://example.com/delete-me',
      })
      .expect(201)

    await api
      .delete(`/api/blogs/${created.body.id}`)
      .set('Authorization', authHeader(token))
      .expect(204)

    const blogsAtEnd = await helper.blogsInDb()
    assert.equal(blogsAtEnd.length, helper.initialBlogs.length)
    assert.ok(!blogsAtEnd.some((blog) => blog.id === created.body.id))
  })

  test('deleting a blog that does not exist responds with 404', async () => {
    const missingId = '5a422bc61b54a676234d17fd'
    await api
      .delete(`/api/blogs/${missingId}`)
      .set('Authorization', authHeader(token))
      .expect(404)
  })

  test('deleting a blog with a malformed id responds with 400', async () => {
    await api
      .delete('/api/blogs/not-a-valid-id')
      .set('Authorization', authHeader(token))
      .expect(400)
  })

  // 4.21*: Blog List Expansion, step 9
  test('deleting a blog fails with 401 if no token is provided', async () => {
    const created = await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send({
        title: 'Blog protected by a token',
        author: 'Anonymous',
        url: 'https://example.com/protected',
      })
      .expect(201)

    await api.delete(`/api/blogs/${created.body.id}`).expect(401)

    const blogsAtEnd = await helper.blogsInDb()
    assert.ok(blogsAtEnd.some((blog) => blog.id === created.body.id))
  })

  test('deleting a blog fails with 403 if the user is not the creator', async () => {
    const created = await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send({
        title: 'Blog created by root',
        author: 'Anonymous',
        url: 'https://example.com/owned-by-root',
      })
      .expect(201)

    await api.post('/api/users').send({
      username: 'other',
      name: 'Other User',
      password: 'otherpassword',
    })

    const otherToken = await helper.login(api, 'other', 'otherpassword')

    await api
      .delete(`/api/blogs/${created.body.id}`)
      .set('Authorization', authHeader(otherToken))
      .expect(403)

    const blogsAtEnd = await helper.blogsInDb()
    assert.ok(blogsAtEnd.some((blog) => blog.id === created.body.id))
  })
})

describe('update of a blog', () => {
  // 4.14: Blog List Expansions, step 2
  test('the number of likes of a blog can be updated', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToUpdate = blogsAtStart[0]

    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ likes: 100 })
      .expect(200)

    assert.equal(response.body.id, blogToUpdate.id)
    assert.equal(response.body.likes, 100)

    const blogsAtEnd = await helper.blogsInDb()
    const updated = blogsAtEnd.find((blog) => blog.id === blogToUpdate.id)
    assert.equal(updated.likes, 100)
  })

  test('updating a blog that does not exist responds with 404', async () => {
    const missingId = '5a422bc61b54a676234d17fd'
    await api.put(`/api/blogs/${missingId}`).send({ likes: 1 }).expect(404)
  })

  test('updating a blog with a malformed id responds with 400', async () => {
    await api.put('/api/blogs/not-a-valid-id').send({ likes: 1 }).expect(400)
  })
})

describe('users and their blogs', () => {
  // 4.17: Blog List Expansion, step 5
  test('listing all users displays the blogs created by each user', async () => {
    await api
      .post('/api/blogs')
      .set('Authorization', authHeader(token))
      .send({
        title: 'A blog of the root user',
        author: 'Anonymous',
        url: 'https://example.com/root-blog',
        likes: 4,
      })
      .expect(201)

    const response = await api.get('/api/users').expect(200)
    const root = response.body.find(
      (user) => user.username === helper.rootUser.username
    )

    assert.ok(root)
    assert.equal(root.notes.length, 1)
    assert.equal(root.notes[0].title, 'A blog of the root user')
    assert.equal(root.notes[0].likes, 4)
  })
})

describe('login', () => {
  // 4.18: Blog List Expansion, step 6
  test('succeeds with a correct username and password', async () => {
    const response = await api
      .post('/api/login')
      .send({
        username: helper.rootUser.username,
        password: helper.rootUser.password,
      })
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.ok(response.body.token)
    assert.equal(response.body.username, helper.rootUser.username)
  })

  test('fails with a wrong password', async () => {
    const response = await api
      .post('/api/login')
      .send({ username: helper.rootUser.username, password: 'wrong' })
      .expect(401)

    assert.equal(response.body.error, 'invalid username or password')
  })

  test('fails with an unknown username', async () => {
    await api
      .post('/api/login')
      .send({ username: 'nobody', password: 'whatever' })
      .expect(401)
  })
})
