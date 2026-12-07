import { useAuth } from '../auth/AuthContext'

/**@jsxImportSource ../auth/AuthContext */
describe('AuthContext email change', () => {
  beforeEach(() => {
    // Set up environment variables for tests
    process.env.REACT_APP_SUPABASE_URL = 'https://test.supabase.co'
    process.env.REACT_APP_SUPABASE_ANON_KEY = 'test-anon-key'
    process.env.REACT_APP_APP_ORIGIN = 'http://localhost:3000'
  })

  it('emailSchema validates an email address', () => {
    const { fieldError, emailSchema } = require('../auth/schemas')
    const result = fieldError(emailSchema, 'test@example.com')
    expect(result).toBeNull()
  })

  it('emailSchema rejects invalid email', () => {
    const { fieldError, emailSchema } = require('../auth/schemas')
    const result = fieldError(emailSchema, 'not-an-email')
    expect(result).toBe('Enter an email like name@example.com.')
  })

  it('emailSchema rejects empty string', () => {
    const { fieldError, emailSchema } = require('../auth/schemas')
    const result = fieldError(emailSchema, '')
    expect(result).toBe('Enter your email.')
  })

  it('emailSchema rejects too-long email', () => {
    const { fieldError, emailSchema } = require('../auth/schemas')
    const longEmail = 'a'.repeat(255) + '@example.com'
    const result = fieldError(emailSchema, longEmail)
    expect(result).toBe('That email is too long.')
  })
})