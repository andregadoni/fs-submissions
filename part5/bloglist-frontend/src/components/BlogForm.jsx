import React from 'react'
import PropTypes from 'prop-types'
import { useField } from '../hooks'

const BlogForm = ({ createBlog }) => {
  const title = useField('text')
  const author = useField('text')
  const url = useField('text')

  // 5.20: reset is pulled out of the field so that it is never
  // spread onto the input element as an unknown prop
  const { reset: resetTitle, ...titleInput } = title
  const { reset: resetAuthor, ...authorInput } = author
  const { reset: resetUrl, ...urlInput } = url

  const handleSubmit = event => {
    event.preventDefault()
    createBlog({
      title: titleInput.value,
      author: authorInput.value,
      url: urlInput.value
    })
    // 5.19: the fields are cleared after the form is submitted
    resetTitle()
    resetAuthor()
    resetUrl()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        title
        <input {...titleInput} />
      </div>
      <div>
        author
        <input {...authorInput} />
      </div>
      <div>
        url
        <input {...urlInput} />
      </div>
      <button type="submit">create</button>
    </form>
  )
}

BlogForm.propTypes = {
  createBlog: PropTypes.func.isRequired
}

export default BlogForm
