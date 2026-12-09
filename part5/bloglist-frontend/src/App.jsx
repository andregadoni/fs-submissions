import React, { useState, useEffect, useRef } from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import { AppBar, Toolbar, Button, Container, Typography } from '@mui/material'
import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import blogService from './services/blogs'
import loginService from './services/login'
import { useField } from './hooks'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)
  const navigate = useNavigate()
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

  // 5.24/5.27: the list of blogs is public, it is fetched also when
  // nobody is logged in
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const returnedBlogs = await blogService.getAll()
        setBlogs(returnedBlogs)
      } catch {
        showNotification('failed to fetch blogs', 'error')
      }
    }

    fetchBlogs()
  }, [])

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
      // 5.24: after logging in the user is directed to the blog list
      navigate('/')
    } catch {
      showNotification('wrong username or password', 'error')
    }
  }

  // 5.2: logging out removes every detail of the user from the browser
  // 5.24: after logging out the user is directed to the blog list
  const handleLogout = () => {
    window.localStorage.clear()
    blogService.setToken(null)
    setUser(null)
    navigate('/')
    showNotification('logged out', 'success')
  }

  // 5.3 + 5.4: a logged in user can add new blogs
  // 5.26: after adding a blog the user is redirected to the all blogs view
  const addBlog = async blogObject => {
    try {
      const returnedBlog = await blogService.create(blogObject)
      setBlogs(blogs.concat(returnedBlog))
      showNotification(
        `a new blog ${returnedBlog.title} by ${returnedBlog.author} added`,
        'success'
      )
      navigate('/')
    } catch {
      showNotification('failed to add blog', 'error')
    }
  }

  // 5.7: the backend replaces the whole blog, so all fields are sent
  // 5.25: only logged in users are able to like a blog, the button is
  // rendered by the single blog view only for logged in users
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
  // 5.26: after deleting a blog the user is redirected to the all blogs view
  const deleteBlog = async blog => {
    try {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
      showNotification(`blog ${blog.title} by ${blog.author} deleted`, 'success')
      navigate('/')
    } catch {
      showNotification('failed to delete blog', 'error')
    }
  }

  // 5.8: the blogs are sorted by the number of likes, descending
  const sortedBlogs = blogs.slice().sort((a, b) => b.likes - a.likes)

  const navButtonStyle = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }

  return (
    <Container maxWidth="md">
      {/* 5.30: the navigation bar is an MUI AppBar */}
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" component={Link} to="/" sx={navButtonStyle}>
            blogs
          </Button>
          {user && (
            <Button
              color="inherit"
              component={Link}
              to="/create"
              sx={navButtonStyle}
            >
              new blog
            </Button>
          )}
          {user ? (
            <Button color="inherit" onClick={handleLogout} sx={navButtonStyle}>
              logout
            </Button>
          ) : (
            <Button
              color="inherit"
              component={Link}
              to="/login"
              sx={navButtonStyle}
            >
              login
            </Button>
          )}
          {user && (
            <Typography variant="body1" sx={{ ml: 'auto' }}>
              {user.name} logged in
            </Typography>
          )}
        </Toolbar>
      </AppBar>

      {/* 5.30: notifications are rendered as an MUI Alert */}
      <Notification notification={notification} />

      <Routes>
        <Route path="/" element={<BlogList blogs={sortedBlogs} />} />
        <Route
          path="/blogs/:id"
          element={
            <BlogView
              blogs={sortedBlogs}
              user={user}
              likeBlog={likeBlog}
              deleteBlog={deleteBlog}
            />
          }
        />
        <Route
          path="/login"
          element={
            user ? (
              <Navigate replace to="/" />
            ) : (
              <div>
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
        />
        <Route
          path="/create"
          element={
            user ? (
              <BlogForm createBlog={addBlog} />
            ) : (
              <Navigate replace to="/login" />
            )
          }
        />
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </Container>
  )
}

export default App
