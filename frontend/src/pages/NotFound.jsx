import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-5 py-24 text-center">
      <h1 className="text-4xl font-bold">We can't find that page</h1>
      <p className="mt-3 text-ink/70">The link may be old, or the address may have a typo.</p>
      <Link to="/" className="btn-primary mt-8">Go to the homepage</Link>
    </main>
  )
}
