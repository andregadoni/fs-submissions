import React, { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import blogService from './services/blogs'
import loginService from './services/login'
import { useField } from './hooks'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const blogFormRef = useRef(null)
  const notificationTimer = useRef(null)

  const username = useField('text')
  const password = useField('password')
  const { reset, ...usernameInput } = username
  const { reset: resetPassword, ...passwordInput } = password

  const showNotification = (message, type) => {
    setNotification({ message, type })
    if (notificationTimer.current) {
      clearTimeout(notificationTimer.current)
    }
    notificationTimer.current = setTimeout(() => setNotification(null), 5000)
  }

  // 5.2: restore the logged in user from the local storage on page load
  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')
    if (loggedUserJSON) {
      const loggedUser = JSON.parse(loggedUserJSON)
      setUser(loggedUser)
      blogService.setToken(loggedUser.token)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (notificationTimer.current) {
        clearTimeout(notificationTimer.current)
      }
    }
  }, [])

  // 5.1/5.8: blogs are fetched only when a user is logged in
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const returnedBlogs = await blogService.getAll()
        setBlogs(returnedBlogs)
      } catch {
        showNotification('failed to fetch blogs', 'error')
      }
    }

    if (user) {
      fetchBlogs()
    }
  }, [user])

  // 5.1 + 5.18: login, driven by the useField hook
  const handleLogin = async event => {
    event.preventDefault()
    try {
      const loggedUser = await loginService.login({
        username: usernameInput.value,
        password: passwordInput.value
      })
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(loggedUser))
      blogService.setToken(loggedUser.token)
      setUser(loggedUser)
      reset()
      resetPassword()
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  // 5.2: logging out removes every detail of the user from the browser
  const handleLogout = () => {
    window.localStorage.clear()
    blogService.setToken(null)
    setUser(null)
    setBlogs([])
    showNotification('logged out', 'success')
  }

  // 5.3 + 5.4: a logged in user can add new blogs
  const addBlog = async blogObject => {
    try {
      const returnedBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(returnedBlog))
      if (blogFormRef.current) {
        blogFormRef.current.toggleVisibility()
      }
      showNotification(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
        'success'
      )
    } catch {
      showNotification('failed to add blog', 'error')
    }
  }

  // 5.7: the backend replaces the whole blog, so all fields are sent
  const likeBlog = async blog => {
    try {
      const changedBlog = { ...blog, likes: blog.likes + 1 }
      const returnedBlog = await blogService.update(blog.id, changedBlog)
      setBlogs(blogs.map(b => (b.id === blog.id ? returnedBlog : b)))
      showNotification(`you liked ${blog.title}`, 'success')
    } catch {
      showNotification(`failed to like ${blog.title}`, 'error')
    }
  }

  // 5.9: deleting is confirmed by the user before the request is made
  const deleteBlog = async blog => {
    try {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
      showNotification(`blog ${blog.title} by ${blog.author} deleted`, 'success')
    } catch {
      showNotification('failed to delete blog', 'error')
    }
  }

  if (user === null) {
    return (
      <div>
        <Notification notification={notification} />
        <h2>Log in to application</h2>
        <LoginForm
          handleSubmit={handleLogin}
          username={usernameInput.value}
          password={passwordInput.value}
          handleUsernameChange={usernameInput.onChange}
          handlePasswordChange={passwordInput.onChange}
        />
      </div>
    )
  }

  // 5.8: the blogs are sorted by the number of likes, descending
  const sortedBlogs = blogs.slice().sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <Notification notification={notification} />
      <h2>blogs</h2>
      <p>
        {user.name} logged in <button onClick={handleLogout}>logout</button>
      </p>
      <Togglable buttonLabel="new blog" ref={blogFormRef}>
        <BlogForm createBlog={addBlog} />
      </Togglable>
      {sortedBlogs.map(blog => (
        <Blog
          key={blog.id}
          blog={blog}
          likeBlog={likeBlog}
          deleteBlog={deleteBlog}
          currentUser={user}
        />
      ))}
    </div>
  )
}

export default App
