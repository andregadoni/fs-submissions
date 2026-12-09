// End-to-end tests for the blog list application.
//
// Exercises 5.17-5.23 are the original Playwright suite and 5.28 is the
// reworked version of it for the routed application (5.24-5.26): the
// scenarios of 5.28 are the tests marked with "5.28" below, the sorting
// test of 5.23 was dropped by 5.28 in the course but is kept here since
// it still passes against the routed application.
const { test, expect, beforeEach, describe } = require('@playwright/test')

const API = 'http://localhost:3001'

const mainUser = { username: 'tester', password: 'salainen', name: 'Test User' }
const otherUser = { username: 'other', password: 'sekret', name: 'Other User' }

// --- helpers for the backend API -------------------------------------

const resetDatabase = async request => {
  const response = await request.post(`${API}/api/testing/reset`)
  expect(response.ok()).toBe(true)
}

const createUser = async (request, user) => {
  const response = await request.post(`${API}/api/users`, { data: user })
  expect(response.ok()).toBe(true)
}

const apiLogin = async (request, user) => {
  const response = await request.post(`${API}/api/login`, { data: user })
  expect(response.ok()).toBe(true)
  return (await response.json()).token
}

const createBlogThroughApi = async (request, user, blog) => {
  const token = await apiLogin(request, user)
  const response = await request.post(`${API}/api/blogs`, {
    data: blog,
    headers: { Authorization: `Bearer ${token}` }
  })
  expect(response.ok()).toBe(true)
}

// --- helper for logging in through the user interface ----------------

const loginThroughUi = async (page, user) => {
  await page.goto('/login')
  await page.getByLabel('username').fill(user.username)
  await page.getByLabel('password').fill(user.password)
  await page.getByRole('button', { name: 'login' }).click()
}

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    // empty the db here
    await resetDatabase(request)
    // create a user for the backend here
    await createUser(request, mainUser)
    await createUser(request, otherUser)
    await page.goto('/')
  })

  // 5.17: the application shows the login form. Since exercise 5.24 the
  // login form lives in the /login view reached from the navigation bar.
  test('Login form is shown', async ({ page }) => {
    await page.getByRole('link', { name: 'login' }).click()

    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    // 5.18 + 5.28: login succeeds with the correct username/password combination
    test('succeeds with correct credentials', async ({ page }) => {
      await loginThroughUi(page, mainUser)

      await expect(page.getByText(`${mainUser.name} logged in`)).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
      await expect(page).toHaveURL('/')
    })

    // 5.18 + 5.28: login fails if the username/password is incorrect
    test('fails with wrong credentials', async ({ page }) => {
      await page.goto('/login')
      await page.getByLabel('username').fill(mainUser.username)
      await page.getByLabel('password').fill('wrong-password')
      await page.getByRole('button', { name: 'login' }).click()

      await expect(page.getByText('wrong username or password')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout' })).toHaveCount(0)
      await expect(page.getByLabel('username')).toBeVisible()
    })
  })

  // 5.24: after logging in and out the user is directed to the page that
  // lists all blogs
  test('after logging in and out the user is directed to the blog list', async ({
    page
  }) => {
    await loginThroughUi(page, mainUser)
    await expect(page).toHaveURL('/')

    await page.getByRole('button', { name: 'logout' }).click()

    await expect(page).toHaveURL('/')
    await expect(page.getByRole('link', { name: 'login' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'blogs' })).toBeVisible()
    await expect(page.getByText(`${mainUser.name} logged in`)).toHaveCount(0)
  })

  // 5.22: only the user who added the blog sees the blog's delete button
  test('only the user who added the blog sees the delete button', async ({
    page,
    request
  }) => {
    await createBlogThroughApi(request, mainUser, {
      title: 'Foreign blog',
      author: 'Test Author',
      url: 'https://example.com/foreign',
      likes: 0
    })

    await loginThroughUi(page, otherUser)
    await expect(page.getByText(`${otherUser.name} logged in`)).toBeVisible()

    await page.getByRole('link', { name: 'Foreign blog' }).click()

    await expect(page.getByRole('button', { name: 'like' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'delete' })).toHaveCount(0)
  })

  // 5.23: the blogs are arranged in the order according to the likes,
  // the blog with the most likes first. Exercise 5.28 dropped this test,
  // it is kept because it still passes against the routed application.
  test('blogs are arranged in order according to the likes, most liked first', async ({
    page,
    request
  }) => {
    await createBlogThroughApi(request, mainUser, {
      title: 'Least liked',
      author: 'Test Author',
      url: 'https://example.com/least',
      likes: 1
    })
    await createBlogThroughApi(request, mainUser, {
      title: 'Middle liked',
      author: 'Test Author',
      url: 'https://example.com/middle',
      likes: 3
    })
    await createBlogThroughApi(request, mainUser, {
      title: 'Most liked',
      author: 'Test Author',
      url: 'https://example.com/most',
      likes: 5
    })

    await page.goto('/')

    // wait until the list of blogs has been fetched from the backend
    await expect(page.locator('.blogTitle')).toHaveCount(3)
    const titles = await page.locator('.blogTitle').allTextContents()
    expect(titles).toEqual(['Most liked', 'Middle liked', 'Least liked'])
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginThroughUi(page, mainUser)
      await expect(page.getByText(`${mainUser.name} logged in`)).toBeVisible()
    })

    // 5.19 + 5.28: a logged-in user can create a blog
    test('a new blog can be created', async ({ page }) => {
      await page.getByRole('link', { name: 'new blog' }).click()

      await page.getByLabel('title').fill('End to end testing with Playwright')
      await page.getByLabel('author').fill('Test Author')
      await page.getByLabel('url').fill('https://example.com/playwright')
      await page.getByRole('button', { name: 'create' }).click()

      // 5.26: after adding a blog the user is redirected to all blogs
      await expect(page).toHaveURL('/')
      await expect(
        page.getByRole('link', { name: 'End to end testing with Playwright' })
      ).toBeVisible()
    })

    // 5.20 + 5.28: a logged-in user can like blogs
    test('a blog can be liked', async ({ page, request }) => {
      await createBlogThroughApi(request, mainUser, {
        title: 'Likeable blog',
        author: 'Test Author',
        url: 'https://example.com/likeable',
        likes: 0
      })

      await page.goto('/')
      await page.getByRole('link', { name: 'Likeable blog' }).click()

      await expect(page.getByText('likes 0')).toBeVisible()
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
    })

    // 5.21 + 5.28: a logged-in user can delete a blog
    test('a blog can be deleted', async ({ page, request }) => {
      await createBlogThroughApi(request, mainUser, {
        title: 'Deletable blog',
        author: 'Test Author',
        url: 'https://example.com/deletable',
        likes: 0
      })

      await page.goto('/')
      await page.getByRole('link', { name: 'Deletable blog' }).click()

      // the delete operation asks for confirmation with window.confirm
      page.once('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'delete' }).click()

      // 5.26: after deleting a blog the user is redirected to all blogs
      await expect(page).toHaveURL('/')
      await expect(
        page.getByRole('link', { name: 'Deletable blog' })
      ).toHaveCount(0)
    })
  })
})
