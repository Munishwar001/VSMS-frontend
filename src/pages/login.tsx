import { useEffect, useState } from 'react'
import type { SubmitEvent } from 'react'
import { useNavigate } from 'react-router'
import { useAppStore } from '../store'

interface FormErrors {
  email?: string
  password?: string
}

function validate(email: string, password: string): FormErrors {
  const errors: FormErrors = {}

  if (!email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address'
  }

  if (!password) {
    errors.password = 'Password is required'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return errors
}

function Login() {
  const navigate = useNavigate()
  const login = useAppStore((state) => state.login)
  const user = useAppStore((state) => state.user)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError('')

    const nextErrors = validate(email, password)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    try {
      await login(email, password)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Invalid email or password')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClasses =
    'w-full text-[var(--text-h)] bg-[var(--bg)] border border-[var(--border)] rounded-lg px-3 py-2.5 box-border transition-colors outline-none focus:border-[var(--accent)] focus:ring-[3px] focus:ring-[var(--accent-bg)] aria-invalid:border-red-500'

  return (
    <div className="min-h-svh flex items-center justify-center p-6 box-border">
      <div className="w-full max-w-[380px] border border-[var(--border)] rounded-xl p-8 box-border bg-[var(--bg)] shadow-[var(--shadow)]">
        <h1 className="text-[28px] leading-none font-medium text-[var(--text-h)] text-left m-0 mb-1">
          Welcome back
        </h1>
        <p className="text-left text-[var(--text)] mb-6">
          Sign in to your account to continue
        </p>

        {formError && (
          <p className="text-sm text-red-500 bg-red-500/10 border border-red-500/40 rounded-lg px-3 py-2.5 mb-4 text-left">
            {formError}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="text-left mb-4">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[var(--text-h)] mb-1.5"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClasses}
            />
            {errors.email && (
              <p className="text-[13px] text-red-500 mt-1.5" id="email-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="text-left mb-4">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[var(--text-h)] mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'password-error' : undefined}
              className={inputClasses}
            />
            {errors.password && (
              <p className="text-[13px] text-red-500 mt-1.5" id="password-error">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full font-medium text-white bg-[var(--accent)] rounded-lg py-2.5 px-3 cursor-pointer transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
