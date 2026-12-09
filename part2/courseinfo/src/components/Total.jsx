// 2.2: shows the sum of the exercises of the course
// 2.3: the sum is calculated with the array method reduce
const Total = ({ parts }) => {
  const total = parts.reduce((sum, part) => sum + part.exercises, 0)

  return (
    <p>
      <b>Total of exercises: {total}</b>
    </p>
  )
}

export default Total
