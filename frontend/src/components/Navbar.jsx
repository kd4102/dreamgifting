import { Link, NavLink } from 'react-router-dom'
import { Gift } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-royal">
          <Gift aria-hidden="true" className="h-5 w-5" /> DreamGifting
        </Link>
        <div className="hidden items-center gap-7 text-sm font-medium md:flex">
          <NavLink to="/" end className="hover:text-royal">Home</NavLink>
          <a href="/#how" className="hover:text-royal">How it works</a>
          <a href="/#features" className="hover:text-royal">Features</a>
          <Link to="/e/rahul-priya" className="hover:text-royal">Sample event</Link>
        </div>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link to="/dashboard" className="btn-ghost !px-4 !py-2">Dashboard</Link>
              <button onClick={logout} className="btn-primary !px-4 !py-2">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost !px-4 !py-2">Log in</Link>
              <Link to="/register" className="btn-primary !px-4 !py-2">Get started</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}
