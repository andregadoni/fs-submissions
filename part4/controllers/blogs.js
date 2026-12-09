const blogsRouter = require('express').Router()
const Blog = require('../models/blog')

const userFields = { username: 1, name: 1 }

blogsRouter.get('/', async (request, response) => {
  const blogs = await Blog.find({}).populate('user', userFields)
  response.json(blogs)
})

blogsRouter.get('/:id', async (request, response) => {
  const blog = await Blog.findById(request.params.id).populate(
    'user',
    userFields
  )

  if (blog) {
    response.json(blog)
  } else {
    response.status(404).end()
  }
})

// exercise 4.19: a valid token is required and the user identified by
// the token is designated as the creator of the blog
blogsRouter.post('/', async (request, response) => {
  const body = request.body

  if (!request.user) {
    return response.status(401).json({ error: 'token missing or invalid' })
  }

  if (!body.title || !body.url) {
    return response.status(400).json({ error: 'title and url are required' })
  }

  const user = request.user

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes: body.likes,
    user: user._id,
  })

  const savedBlog = await blog.save()

  user.notes = user.notes.concat(savedBlog._id)
  await user.save()

  const populatedBlog = await Blog.findById(savedBlog._id).populate(
    'user',
    userFields
  )

  response.status(201).json(populatedBlog)
})

// exercise 4.13: deleting a single blog
// exercise 4.21: only the user who added the blog can delete it
blogsRouter.delete('/:id', async (request, response) => {
  if (!request.user) {
    return response.status(401).json({ error: 'token missing or invalid' })
  }

  const blog = await Blog.findById(request.params.id)

  if (!blog) {
    return response.status(404).json({ error: 'blog not found' })
  }

  if (!blog.user || blog.user.toString() !== request.user.id.toString()) {
    return response
      .status(403)
      .json({ error: 'forbidden: only the creator can delete the blog' })
  }

  await Blog.findByIdAndDelete(request.params.id)
  response.status(204).end()
})

// exercise 4.14: updating the information of an individual blog
blogsRouter.put('/:id', async (request, response) => {
  const body = request.body

  const updates = {}
  for (const field of ['title', 'author', 'url', 'likes']) {
    if (body[field] !== undefined) {
      updates[field] = body[field]
    }
  }

  const updatedBlog = await Blog.findByIdAndUpdate(
    request.params.id,
    updates,
    {
      returnDocument: 'after',
      runValidators: true,
      context: 'query',
    }
  ).populate('user', userFields)

  if (!updatedBlog) {
    return response.status(404).end()
  }

  response.json(updatedBlog)
})

module.exports = blogsRouter
