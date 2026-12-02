import type { Course } from './courses.ts'

export type Student = {
  name: string
  surname: string
  email: string
  course: Course
  observations: string | null
}
