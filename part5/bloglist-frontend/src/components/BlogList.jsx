import React from 'react'
import PropTypes from 'prop-types'
import { Typography } from '@mui/material'
import Blog from './Blog'

// 5.24: the root view of the application lists all blogs
const BlogList = ({ blogs }) => (
  <div>
    <Typography variant="h5" sx={{ mt: 2, mb: 1 }}>
      blogs
    </Typography>
    {blogs.map(blog => (
      <Blog key={blog.id} blog={blog} />
    ))}
  </div>
)

BlogList.propTypes = {
  blogs: PropTypes.array.isRequired
}

export default BlogList
