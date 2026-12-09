function Student(props) {
  return (
    <div>
      <h2>Student Information</h2>
      <p>Student Name: {props.name}</p>
      <p>Student Course: {props.course}</p>
      <p>Faculty Name: {props.faculty}</p>
      <p>Student Age: {props.age}</p>
      <p>Student Gender: {props.Gender}</p>
    </div>
  )
}

export default Student

