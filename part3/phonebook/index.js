const express = require('express')
const cors = require('cors')
const morgan = require('morgan')

const app = express()

let persons = [
  {
    id: '1',
    name: 'Arto Hellas',
    number: '040-123456'
  },
  {
    id: '2',
    name: 'Ada Lovelace',
    number: '39-44-5323523'
  },
  {
    id: '3',
    name: 'Dan Abramov',
    number: '12-43-234345'
  },
  {
    id: '4',
    name: 'Mary Poppendieck',
    number: '39-23-6423122'
  }
]

app.use(express.static('dist'))
app.use(express.json())
app.use(cors())

// 3.7: morgan with the tiny configuration
// 3.8: custom token that also logs the data sent in POST requests
morgan.token('body', request => JSON.stringify(request.body))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

// 3.2: info page with the time of the request and the number of entries
app.get('/info', (request, response) => {
  const date = new Date()
  response.send(
    `<p>Phonebook has info for ${persons.length} persons</p><p>${date}</p>`
  )
})

// 3.1: hardcoded list of phonebook entries
app.get('/api/persons', (request, response) => {
  response.json(persons)
})

// 3.3: a single entry, 404 if not found
app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find(person => person.id === id)

  if (person) {
    response.json(person)
  } else {
    response.status(404).end()
  }
})

// 3.4: delete a single entry
app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  persons = persons.filter(person => person.id !== id)
  response.status(204).end()
})

// 3.5: new entries with a randomly generated id
app.post('/api/persons', (request, response) => {
  const body = request.body

  // 3.6: error handling for creating new entries
  if (!body.name) {
    return response.status(400).json({ error: 'name missing' })
  }

  if (!body.number) {
    return response.status(400).json({ error: 'number missing' })
  }

  if (persons.some(person => person.name === body.name)) {
    return response.status(400).json({ error: 'name must be unique' })
  }

  const person = {
    id: String(Math.floor(Math.random() * 10000000)),
    name: body.name,
    number: body.number
  }

  persons = persons.concat(person)
  response.status(201).json(person)
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
