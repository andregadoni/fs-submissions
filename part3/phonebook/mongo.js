// Command line tool for the phonebook database (exercise 3.12)
//
//   node mongo.js <password>                 -> list all entries
//   node mongo.js <password> <name> <number> -> add an entry
//
// The password is used to build the MongoDB Atlas connection string. If the
// environment variable MONGODB_URI is defined (e.g. in the .env file), that
// url is used instead, so the same script also works against a local
// database. The password is never written to any file that is committed.
require('dotenv').config()
const mongoose = require('mongoose')

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const url = process.env.MONGODB_URI
  ? process.env.MONGODB_URI
  : `mongodb+srv://fullstack:${password}@cluster0.xxxxx.mongodb.net/phonebook?retryWrites=true&w=majority`

const personSchema = new mongoose.Schema({
  name: String,
  number: String
})

const Person = mongoose.model('Person', personSchema)

mongoose.connect(url)

if (process.argv.length === 3) {
  Person
    .find({})
    .then(persons => {
      console.log('phonebook:')
      persons.forEach(person => {
        console.log(`${person.name} ${person.number}`)
      })
      mongoose.connection.close()
    })
} else if (process.argv.length === 5) {
  const person = new Person({
    name: process.argv[3],
    number: process.argv[4]
  })

  person
    .save()
    .then(() => {
      console.log(`added ${person.name} number ${person.number} to phonebook`)
      mongoose.connection.close()
    })
} else {
  console.log('usage: node mongo.js <password> [name number]')
  mongoose.connection.close()
}
