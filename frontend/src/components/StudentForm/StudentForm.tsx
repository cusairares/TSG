import { useState } from 'react'
import { COURSES, type Course } from '../../types/courses'
import './StudentForm.css'

function StudentForm() {
  const [name, setName] = useState('')
  const [surname, setSurname] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState<Course>(COURSES[0])
  const [observations, setObservations] = useState('')

  return (
    <form className="student-form" onSubmit={(e) => e.preventDefault()}>
      <div className="student-form-fields">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="student-form-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          name="surname"
          placeholder="Surname"
          className="student-form-surname"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="student-form-email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select
          name="course"
          className="student-form-course"
          value={course}
          onChange={(e) => setCourse(e.target.value as Course)}
        >
          {COURSES.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="observations"
          placeholder="Observations"
          className="student-form-observations"
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
        />
        <button type="submit" className="student-form-submit">
          Submit
        </button>
      </div>
    </form>
  )
}

export default StudentForm
