const jwt = require('jsonwebtoken')
const logger = require('./logger')
const config = require('./config')
const User = require('../models/user')

const requestLogger = (request, response, next) => {
  logger.info('Method:', request.method)
  logger.info('Path:  ', request.path)
  logger.info('Body:  ', request.body)
  next()
}

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

// exercise 4.20: takes the token from the Authorization header and
// assigns it to the token field of the request object
const tokenExtractor = (request, response, next) => {
  const authorization = request.get('authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    request.token = authorization.replace('Bearer ', '')
  }
  next()
}

// exercise 4.22: identifies the user related to the request and attaches
// it to the request object. If there is no (valid) token the request is
// simply passed forward, the route handlers decide whether a missing
// user is an error (GET requests work without a token).
const userExtractor = async (request, response, next) => {
  try {
    if (request.token) {
      const decodedToken = jwt.verify(request.token, config.SECRET)
      if (decodedToken.id) {
        request.user = await User.findById(decodedToken.id)
      }
    }
  } catch (error) {
    logger.info('token verification failed:', error.message)
  }
  next()
}

const errorHandler = (error, request, response, next) => {
  logger.error(error.name, error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  }

  if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  // duplicate key, e.g. username is not unique
  if (error.code === 11000) {
    return response
      .status(400)
      .json({ error: 'expected `username` to be unique' })
  }

  if (error.name === 'JsonWebTokenError') {
    return response.status(401).json({ error: 'token invalid' })
  }

  next(error)
}

module.exports = {
  requestLogger,
  unknownEndpoint,
  tokenExtractor,
  userExtractor,
  errorHandler,
}
