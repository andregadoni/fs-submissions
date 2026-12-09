import React from 'react'
import PropTypes from 'prop-types'
import { useParams } from 'react-router-dom'
import { Paper, Typography, Button, Link as MuiLink } from '@mui/material'

// 5.25: a view that displays the information of a single blog post
const BlogView = ({ blogs, user, likeBlog, deleteBlog }) => {
  const { id } = useParams()
  const blog = blogs.find(b => b.id === id)

  // the blog may not be known yet while the list is still being fetched
  if (!blog) {
    return null
  }

  // 5.10/5.22: only the user who added the blog can delete it
  const ownsBlog = () => {
    if (!user || !blog.user) {
      return false
    }
    if (typeof blog.user === 'string') {
      return blog.user === user.id
    }
    if (blog.user.username) {
      return blog.user.username === user.username
    }
    return Boolean(user.id) && blog.user.id === user.id
  }

  const handleLike = () => {
    likeBlog(blog)
  }

  const handleDelete = () => {
    if (window.confirm(`remove blog ${blog.title} by ${blog.author}?`)) {
      deleteBlog(blog)
    }
  }

  return (
    <Paper className="blog" elevation={2} sx={{ p: 2, mt: 2 }}>
      <Typography variant="h4" component="h1">
        {blog.title}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary">
        {blog.author}
      </Typography>
      <div className="blogUrl" style={{ marginTop: 8 }}>
        <MuiLink href={blog.url} target="_blank" rel="noreferrer">
          {blog.url}
        </MuiLink>
      </div>
      <div className="blogLikes" style={{ marginTop: 8 }}>
        <Typography component="span">likes {blog.likes}</Typography>
        {user && (
          <Button
            className="likeButton"
            variant="contained"
            size="small"
            onClick={handleLike}
            sx={{ ml: 1 }}
          >
            like
          </Button>
        )}
      </div>
      <Typography className="blogUser" variant="body2" sx={{ mt: 1 }}>
        added by {blog.user && blog.user.name ? blog.user.name : 'unknown'}
      </Typography>
      {user && ownsBlog() && (
        <Button
          className="deleteButton"
          color="error"
          variant="outlined"
          onClick={handleDelete}
          sx={{ mt: 1 }}
        >
          delete
        </Button>
      )}
    </Paper>
  )
}

BlogView.propTypes = {
  blogs: PropTypes.array.isRequired,
  user: PropTypes.shape({
    id: PropTypes.string,
    username: PropTypes.string,
    name: PropTypes.string
  }),
  likeBlog: PropTypes.func.isRequired,
  deleteBlog: PropTypes.func.isRequired
}

export default BlogView
