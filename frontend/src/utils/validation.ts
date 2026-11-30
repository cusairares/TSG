import type { Student } from '../types/student.ts'

const MAX_NAME_LENGTH = 30
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type StudentErrors = Partial<Record<keyof Student, string>>

export function validateStudent(student: Student): StudentErrors {
  const errors: StudentErrors = {}

  const trimmedName = student.name.trim()
  if (!trimmedName) {
    errors.name = 'Name is required'
  } else if (trimmedName.length > MAX_NAME_LENGTH) {
    errors.name = `Name must be at most ${MAX_NAME_LENGTH} characters`
  }

  const trimmedSurname = student.surname.trim()
  if (!trimmedSurname) {
    errors.surname = 'Surname is required'
  } else if (trimmedSurname.length > MAX_NAME_LENGTH) {
    errors.surname = `Surname must be at most ${MAX_NAME_LENGTH} characters`
  }

  if (!EMAIL_REGEX.test(student.email.trim())) {
    errors.email = 'Invalid email address'
  }

  return errors
}

export type AdminLoginErrors = Partial<Record<'adminEmail' | 'adminPassword', string>>

export function validateAdminLogin(
  adminEmail: string,
  adminPassword: string,
): AdminLoginErrors {
  const errors: AdminLoginErrors = {}

  if (!EMAIL_REGEX.test(adminEmail.trim())) {
    errors.adminEmail = 'Invalid email address'
  }

  if (!adminPassword.trim()) {
    errors.adminPassword = 'Password is required'
  }

  return errors
}
