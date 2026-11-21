import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../auth/AuthContext'
import { errorMessage } from '../lib/api'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
})

const registerSchema = z.object({
  fullName: z.string().trim().min(1, 'Enter your name.').max(120),
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(10, 'Use at least 10 characters.').max(72, 'Use 72 characters or fewer.'),
})

export default function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const { login, register: signUp } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(isRegister ? registerSchema : loginSchema),
  })

  const onSubmit = async (values) => {
    setServerError('')
    try {
      await (isRegister ? signUp(values) : login(values))
      navigate(location.state?.from ?? '/dashboard', { replace: true })
    } catch (err) {
      setServerError(errorMessage(err))
    }
  }

  const Field = ({ name, label, type = 'text', autoComplete }) => (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-semibold">{label}</label>
      <input id={name} type={type} autoComplete={autoComplete} className="field"
             aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-err` : undefined}
             {...register(name)} />
      {errors[name] && <p id={`${name}-err`} className="mt-1 text-sm text-rose-deep">{errors[name].message}</p>}
    </div>
  )

  return (
    <main className="mx-auto max-w-md px-5 py-14">
      <h1 className="text-3xl font-bold">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
      <p className="mt-2 text-ink/70">
        {isRegister ? 'Organizers need an account. Your guests never do.' : 'Log in to manage your events.'}
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
        {isRegister && <Field name="fullName" label="Full name" autoComplete="name" />}
        <Field name="email" label="Email" type="email" autoComplete="email" />
        <Field name="password" label="Password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} />
        {serverError && <p role="alert" className="rounded-xl bg-rose/15 px-4 py-3 text-sm text-rose-deep">{serverError}</p>}
        <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
          {isSubmitting ? 'Please wait…' : isRegister ? 'Create account' : 'Log in'}
        </button>
      </form>
      <p className="mt-6 text-sm text-ink/70">
        {isRegister ? 'Already have an account? ' : 'New to DreamGifting? '}
        <Link to={isRegister ? '/login' : '/register'} className="font-semibold text-royal underline">
          {isRegister ? 'Log in' : 'Create an account'}
        </Link>
      </p>
    </main>
  )
}
