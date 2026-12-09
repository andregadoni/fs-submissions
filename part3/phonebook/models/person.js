const mongoose = require('mongoose')

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    // 3.19: the name has to be at least three characters long
    minLength: 3
  },
  number: {
    type: String,
    required: true,
    // 3.20: a phone number has a length of 8 or more...
    minLength: 8,
    // ...and is formed of two parts separated by -, the first part has two
    // or three numbers and the second part also consists of numbers
    validate: {
      validator: function (value) {
        return /^\d{2,3}-\d+$/.test(value)
      },
      message: props =>
        `${props.value} is not a valid phone number: it must have a length of 8 or more and be formed of two parts separated by -, where the first part has two or three numbers and the second part consists of numbers (e.g. 09-1234556 or 040-22334455)`
    }
  }
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Person', personSchema)
