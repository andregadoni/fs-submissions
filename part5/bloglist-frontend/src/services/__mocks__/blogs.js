const blogs = [
  {
    id: '5a422a851b54a676234d17f9',
    title: 'React patterns',
    author: 'Michael Chan',
    url: 'https://reactpatterns.com/',
    likes: 7,
    user: {
      id: 'u1',
      username: 'tester',
      name: 'Donald Tester'
    }
  },
  {
    id: '5a422aa71b54a676234d17fb',
    title: 'Go To Statement Considered Harmful',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
    likes: 5,
    user: {
      id: 'u1',
      username: 'tester',
      name: 'Donald Tester'
    }
  },
  {
    id: '5a422b3a1b54a676234d17fc',
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
    likes: 12,
    user: {
      id: 'u2',
      username: 'other',
      name: 'Other User'
    }
  }
]

const getAll = () => {
  return Promise.resolve(blogs)
}

const create = newBlog => {
  return Promise.resolve({ ...newBlog, id: 'new-id' })
}

const update = (id, changedBlog) => {
  return Promise.resolve({ ...changedBlog, id })
}

const remove = () => {
  return Promise.resolve({})
}

const setToken = () => {}

export default { getAll, create, update, remove, setToken }
