import Content from './Content'
import Header from './Header'
import Total from './Total'

// 2.1: component responsible for formatting a single course
// 2.5: declared as a separate module, imported by App
const Course = ({ course }) => (
  <div>
    <Header name={course.name} />
    <Content parts={course.parts} />
    <Total parts={course.parts} />
  </div>
)

export default Course
