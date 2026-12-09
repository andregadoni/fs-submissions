import React from 'react'
import PropTypes from 'prop-types'
import { Paper, TextField, Button, Typography } from '@mui/material'
import { useField } from '../hooks'

// 5.29: the blog creation form is styled with MaterialUI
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
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={2}
      sx={{
        p: 2,
        mt: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        maxWidth: 420
      }}
    >
      <Typography variant="h6">create new blog</Typography>
      <TextField label="title" {...titleInput} />
      <TextField label="author" {...authorInput} />
      <TextField label="url" {...urlInput} />
      <Button type="submit" variant="contained">
        create
      </Button>
    </Paper>
  )
}

BlogForm.propTypes = {
  createBlog: PropTypes.func.isRequired
}

export default BlogForm
