// Backend for the end-to-end tests of exercises 5.17-5.23 and 5.28.
//
// The system under test is the blog list backend of part4 (Express +
// mongoose + JWT) loaded exactly as it is. The only addition is the
// /api/testing/reset endpoint that the tests use to empty the database
// before each test, the way the course material suggests.
//
// The database is an in-memory MongoDB (mongodb-memory-server), so no
// external service is needed to run the tests.
const { MongoMemoryServer } = require('mongodb-memory-server')
const express = require('express')

const start = async () => {
  const mongod = await MongoMemoryServer.create()

  // part4 reads these from the environment when it is loaded, so they
  // have to be set before the require below
  process.env.MONGODB_URI = mongod.getUri('bloglist-e2e')
  process.env.SECRET = process.env.SECRET || 'e2e-secret-key'
  process.env.PORT = process.env.PORT || '3001'

  const backend = require('../../part4/app')
  const User = require('../../part4/models/user')
  const Blog = require('../../part4/models/blog')

  const app = express()

  // exercise 5.18: the tests empty the database through this endpoint
  app.post('/api/testing/reset', async (request, response) => {
    await Blog.deleteMany({})
    await User.deleteMany({})
    response.status(204).end()
  })

  app.use(backend)

  const server = app.listen(process.env.PORT, () => {
    console.log(`e2e backend listening on port ${process.env.PORT}`)
  })

  const shutdown = async () => {
    server.close(async () => {
      await mongod.stop()
      process.exit(0)
    })
  }
  process.on('SIGTERM', shutdown)
  process.on('SIGINT', shutdown)
}

start().catch(error => {
  console.error(error)
  process.exit(1)
})
