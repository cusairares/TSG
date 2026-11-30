import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { validateAdminLogin, validateStudent } from './validation.ts'

describe('validateStudent', () => {
  it('returns no errors for valid student', () => {
    const errors = validateStudent({
      name: 'John',
      surname: 'Doe',
      email: 'john@example.com',
      course: 'Maths',
      observations: null,
    })

    assert.deepEqual(errors, {})
  })

  it('rejects name over 30 characters', () => {
    const errors = validateStudent({
      name: 'a'.repeat(31),
      surname: 'Doe',
      email: 'john@example.com',
      course: 'Maths',
      observations: null,
    })

    assert.ok(errors.name)
    assert.equal(errors.email, undefined)
  })

  it('rejects invalid email', () => {
    const errors = validateStudent({
      name: 'John',
      surname: 'Doe',
      email: 'invalid-email',
      course: 'Maths',
      observations: null,
    })

    assert.ok(errors.email)
    assert.equal(errors.name, undefined)
  })

  it('rejects empty name', () => {
    const errors = validateStudent({
      name: '   ',
      surname: 'Doe',
      email: 'john@example.com',
      course: 'Maths',
      observations: null,
    })

    assert.ok(errors.name)
  })
})

describe('validateAdminLogin', () => {
  it('returns no errors for valid credentials', () => {
    const errors = validateAdminLogin('admin@example.com', 'secret')

    assert.deepEqual(errors, {})
  })

  it('rejects invalid email', () => {
    const errors = validateAdminLogin('not-an-email', 'secret')

    assert.ok(errors.adminEmail)
    assert.equal(errors.adminPassword, undefined)
  })

  it('rejects empty password', () => {
    const errors = validateAdminLogin('admin@example.com', '   ')

    assert.ok(errors.adminPassword)
    assert.equal(errors.adminEmail, undefined)
  })
})
