process.env.SECRET = process.env.SECRET || 'test-secret'

const { test, describe, before, after, beforeEach } = require('node:test')
const assert = require('node:assert/strict')
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
const supertest = require('supertest')

const helper = require('./test_helper')
const User = require('../models/user')

let api

before(async () => {
  await helper.initTestDb()
  api = supertest(require('../app'))
})

after(async () => {
  await mongoose.connection.close()
  await helper.stopTestDb()
})

beforeEach(async () => {
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('sekret', 10)
  const user = new User({ username: 'root', name: 'Superuser', passwordHash })
  await user.save()
})

describe('when there is initially one user in db', () => {
  // 4.15: Blog List Expansion, step 3
  test('creation succeeds with a fresh username', async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      username: 'mluukkai',
      name: 'Matti Luukkainen',
      password: 'salainen',
    }

    await api
      .post('/api/users')
      .send(newUser)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert.equal(usersAtEnd.length, usersAtStart.length + 1)

    const usernames = usersAtEnd.map((user) => user.username)
    assert.ok(usernames.includes(newUser.username))
  })

  test('the password is not returned as clear text', async () => {
    const response = await api
      .post('/api/users')
      .send({ username: 'someone', name: 'Some One', password: 'salasana' })
      .expect(201)

    assert.ok(!response.body.password)
    assert.ok(!response.body.passwordHash)

    // usersInDb strips the passwordHash, so we fetch the raw document
    const saved = await User.findOne({ username: 'someone' })
    assert.ok(saved.passwordHash)
    assert.notEqual(saved.passwordHash, 'salasana')
    assert.ok(
      await bcrypt.compare('salasana', saved.passwordHash),
      'the password hash does not match the password'
    )
  })

  test('all users are returned without their password hashes', async () => {
    const response = await api.get('/api/users').expect(200)

    assert.equal(response.body.length, 1)
    response.body.forEach((user) => {
      assert.ok(user.username)
      assert.ok(!user.passwordHash)
    })
  })

  // 4.16*: Blog List Expansion, step 4
  test('creation fails with proper statuscode and message if username already taken', async () => {
    const usersAtStart = await helper.usersInDb()

    const newUser = {
      username: 'root',
      name: 'Superuser',
      password: 'salainen',
    }

    const result = await api
      .post('/api/users')
      .send(newUser)
      .expect(400)
      .expect('Content-Type', /application\/json/)

    const usersAtEnd = await helper.usersInDb()
    assert.ok(result.body.error.includes('expected `username` to be unique'))
    assert.equal(usersAtEnd.length, usersAtStart.length)
  })

  test('creation fails if username or password is missing', async () => {
    const usersAtStart = await helper.usersInDb()

    const withoutPassword = { username: 'validusername', name: 'No Pass' }
    await api.post('/api/users').send(withoutPassword).expect(400)

    const withoutUsername = { name: 'No User', password: 'validpassword' }
    await api.post('/api/users').send(withoutUsername).expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.equal(usersAtEnd.length, usersAtStart.length)
  })

  test('creation fails if username or password is shorter than 3 characters', async () => {
    const usersAtStart = await helper.usersInDb()

    const shortUsername = { username: 'ab', name: 'Short', password: 'validpassword' }
    await api.post('/api/users').send(shortUsername).expect(400)

    const shortPassword = { username: 'validusername', name: 'Short', password: 'ab' }
    await api.post('/api/users').send(shortPassword).expect(400)

    const usersAtEnd = await helper.usersInDb()
    assert.equal(usersAtEnd.length, usersAtStart.length)
  })
})

describe('when a user has blogs', () => {
  // 4.17: Blog List Expansion, step 5
  test('the blogs of a user are returned when listing all users', async () => {
    const user = await User.findOne({ username: 'root' })

    const blog = new (require('../models/blog'))({
      title: 'A blog of root',
      author: 'Root',
      url: 'https://example.com/root',
      likes: 3,
      user: user._id,
    })
    await blog.save()

    // the ids of the notes created by the user are stored in the user document
    user.notes = user.notes.concat(blog._id)
    await user.save()

    const response = await api.get('/api/users').expect(200)
    const returnedRoot = response.body.find(
      (user) => user.username === 'root'
    )

    assert.equal(returnedRoot.notes.length, 1)
    assert.equal(returnedRoot.notes[0].title, 'A blog of root')
  })
})
