import React, { useState } from 'react'
import PropTypes from 'prop-types'

const Blog = ({ blog, likeBlog, deleteBlog, currentUser }) => {
  const [expanded, setExpanded] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const toggleExpanded = () => {
    setExpanded(!expanded)
  }

  const handleLike = () => {
    likeBlog(blog)
  }

  const handleDelete = () => {
    if (window.confirm(`remove blog ${blog.title} by ${blog.author}?`)) {
      deleteBlog(blog)
    }
  }

  // 5.10: the delete button is only shown for blogs added by the user
  const ownsBlog = () => {
    if (!currentUser || !blog.user) {
      return false
    }
    if (typeof blog.user === 'string') {
      return blog.user === currentUser.id
    }
    if (blog.user.username) {
      return blog.user.username === currentUser.username
    }
    return Boolean(currentUser.id) && blog.user.id === currentUser.id
  }

  return (
    <div className="blog" style={blogStyle}>
      <div className="blogTitle" onClick={toggleExpanded}>
        {blog.title} {blog.author}
      </div>
      {expanded && (
        <div className="blogDetails">
          <div className="blogUrl">{blog.url}</div>
          <div className="blogLikes">
            likes {blog.likes}
            <button className="likeButton" onClick={handleLike}>like</button>
          </div>
          <div className="blogUser">
            added by {blog.user && blog.user.name ? blog.user.name : 'unknown'}
          </div>
          {ownsBlog() && (
            <button className="deleteButton" onClick={handleDelete}>delete</button>
          )}
        </div>
      )}
    </div>
  )
}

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
  }).isRequired,
  likeBlog: PropTypes.func.isRequired,
  deleteBlog: PropTypes.func.isRequired,
  currentUser: PropTypes.shape({
    id: PropTypes.string,
    username: PropTypes.string,
    name: PropTypes.string
  })
}

export default Blog
