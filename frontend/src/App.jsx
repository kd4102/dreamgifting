import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Landing from './pages/Landing'
import AuthForm from './pages/AuthForm'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import PublicEvent from './pages/PublicEvent'
import Give from './pages/Give'
import Result from './pages/Result'
import CreateEvent from './pages/CreateEvent'
import ManageEvent from './pages/ManageEvent'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<AuthForm mode="login" />} />
          <Route path="/register" element={<AuthForm mode="register" />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/e/:slug" element={<PublicEvent />} />
          <Route path="/e/:slug/give" element={<Give />} />
          <Route path="/e/:slug/result/:id" element={<Result />} />
          <Route path="/events/new" element={<ProtectedRoute><CreateEvent /></ProtectedRoute>} />
          <Route path="/events/:id" element={<ProtectedRoute><ManageEvent /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}
