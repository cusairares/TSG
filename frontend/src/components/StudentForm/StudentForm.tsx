import { useState, type FormEvent } from 'react'
import { useMainStore } from '../../hooks/useMainStore'
import { COURSES, type Course } from '../../types/courses'
import type { Student } from '../../types/student'
import { validateStudent, type StudentErrors } from '../../utils/validation'
import './StudentForm.css'

function StudentForm() {
  const storedStudent = useMainStore((state) => state.student)
  const setStudent = useMainStore((state) => state.setStudent)
  const setDirty = useMainStore((state) => state.setDirty)
  const preview = useMainStore((state) => state.preview)

  const [name, setName] = useState(storedStudent?.name ?? '')
  const [surname, setSurname] = useState(storedStudent?.surname ?? '')
  const [email, setEmail] = useState(storedStudent?.email ?? '')
  const [course, setCourse] = useState<Course>(storedStudent?.course ?? COURSES[0])
  const [observations, setObservations] = useState(storedStudent?.observations ?? '')
  const [errors, setErrors] = useState<StudentErrors>({})

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const nextStudent: Student = {
      name,
      surname,
      email,
      course,
      observations: observations.trim() || null,
    }

    const validationErrors = validateStudent(nextStudent)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setStudent(nextStudent)
    await preview(nextStudent)
  }

  return (
    <form className="student-form" noValidate onSubmit={handleSubmit}>
      <div className="student-form-fields">
        <div className="student-form-field">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className={errors.name ? 'student-form-name input-error' : 'student-form-name'}
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setDirty(true)
            }}
          />
          <span className="field-error">{errors.name ?? ''}</span>
        </div>
        <div className="student-form-field">
          <input
            type="text"
            name="surname"
            placeholder="Surname"
            className={errors.surname ? 'student-form-surname input-error' : 'student-form-surname'}
            value={surname}
            onChange={(e) => {
              setSurname(e.target.value)
              setDirty(true)
            }}
          />
          <span className="field-error">{errors.surname ?? ''}</span>
        </div>
        <div className="student-form-field">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className={errors.email ? 'student-form-email input-error' : 'student-form-email'}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setDirty(true)
            }}
          />
          <span className="field-error">{errors.email ?? ''}</span>
        </div>
        <div className="student-form-field">
          <select
            name="course"
            className={errors.course ? 'student-form-course input-error' : 'student-form-course'}
            value={course}
            onChange={(e) => {
              setCourse(e.target.value as Course)
              setDirty(true)
            }}
          >
            {COURSES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span className="field-error">{errors.course ?? ''}</span>
        </div>
        <div className="student-form-field">
          <input
            type="text"
            name="observations"
            placeholder="Observations"
            className={
              errors.observations
                ? 'student-form-observations input-error'
                : 'student-form-observations'
            }
            value={observations}
            onChange={(e) => {
              setObservations(e.target.value)
              setDirty(true)
            }}
          />
          <span className="field-error">{errors.observations ?? ''}</span>
        </div>
        <button type="submit" className="student-form-submit">
          Submit
        </button>
      </div>
    </form>
  )
}

export default StudentForm
