import { useState, useEffect } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Notification from './components/Notification'
import personService from './services/persons'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    personService
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
      .catch(error => {
        notify('failed to fetch persons from server', 'error')
      })
  }, [])

  const notify = (message, type) => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  const handleNameChange = event => {
    setNewName(event.target.value)
  }

  const handleNumberChange = event => {
    setNewNumber(event.target.value)
  }

  const handleFilterChange = event => {
    setFilter(event.target.value)
  }

  const personsToShow = persons.filter(person =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  const addPerson = event => {
    event.preventDefault()

    const existingPerson = persons.find(
      person => person.name === newName.trim()
    )

    if (existingPerson) {
      const message = `${newName} is already added to phonebook, replace the old number with the new one?`
      if (window.confirm(message)) {
        const changedPerson = { ...existingPerson, number: newNumber }
        personService
          .update(existingPerson.id, changedPerson)
          .then(returnedPerson => {
            setPersons(
              persons.map(person =>
                person.id !== existingPerson.id ? person : returnedPerson
              )
            )
            notify(
              `Changed ${returnedPerson.name}'s number to ${returnedPerson.number}`,
              'success'
            )
            setNewName('')
            setNewNumber('')
          })
          .catch(error => {
            if (error.response && error.response.status === 404) {
              notify(
                `Information of ${existingPerson.name} has already been removed from server`,
                'error'
              )
              setPersons(
                persons.filter(person => person.id !== existingPerson.id)
              )
            } else {
              // 3.19: display the error message returned by the backend
              // e.g. when the validation of the name or number fails
              notify(
                error.response?.data?.error ||
                  `Failed to update ${existingPerson.name}`,
                'error'
              )
            }
          })
      }
      return
    }

    const personObject = {
      name: newName.trim(),
      number: newNumber,
    }

    personService
      .create(personObject)
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        notify(`Added ${returnedPerson.name}`, 'success')
        setNewName('')
        setNewNumber('')
      })
      .catch(error => {
        // 3.19: display the error message returned by the backend, e.g.
        // when the name is too short or the phone number is invalid
        notify(
          error.response?.data?.error ||
            `Failed to add ${personObject.name} to phonebook`,
          'error'
        )
      })
  }

  const deletePerson = id => {
    const person = persons.find(person => person.id === id)
    if (!person) {
      return
    }

    if (window.confirm(`Delete ${person.name}?`)) {
      personService
        .remove(id)
        .then(() => {
          setPersons(persons.filter(person => person.id !== id))
          notify(`Deleted ${person.name}`, 'success')
        })
        .catch(error => {
          notify(
            `Information of ${person.name} has already been removed from server`,
            'error'
          )
          setPersons(persons.filter(person => person.id !== id))
        })
    }
  }

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification notification={notification} />

      <Filter filter={filter} handleFilterChange={handleFilterChange} />

      <h3>Add a new</h3>

      <PersonForm
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>

      <Persons persons={personsToShow} deletePerson={deletePerson} />
    </div>
  )
}

export default App
