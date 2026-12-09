import React from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { Paper } from '@mui/material'

// 5.24/5.25: a row of the blog list. The title is a link that
// navigates to the single blog view, where the details shown by the
// expandable version of this component (exercise 5.15) live now.
const Blog = ({ blog }) => (
  <Paper className="blog" elevation={1} sx={{ p: 1, mb: 1 }}>
    <Link className="blogTitle" to={`/blogs/${blog.id}`}>
      {blog.title}
    </Link>
    {' '}
    {blog.author}
  </Paper>
)

Blog.propTypes = {
  blog: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string.isRequired,
    author: PropTypes.string,
    url: PropTypes.string,
    likes: PropTypes.number,
    user: PropTypes.shape({
      id: PropTypes.string,
      _id: PropTypes.string,
      username: PropTypes.string,
      name: PropTypes.string
    })
  }).isRequired
}

export default Blog
