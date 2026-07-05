import { useNavigate } from 'react-router'
import { useAppStore } from '../store'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = useAppStore((state) => state.user)
  const logout = useAppStore((state) => state.logout)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-svh flex items-center justify-center p-6 box-border">
      <div className="text-center">
        <h1 className="text-[28px] font-medium text-[var(--text-h)] m-0 mb-1">
          Dashboard
        </h1>
        <p className="text-[var(--text)] mb-4">
          {user ? `Welcome, ${user.name}` : 'Coming soon'}
        </p>
        <button
          onClick={handleLogout}
          className="font-medium text-white bg-[var(--accent)] rounded-lg py-2.5 px-4 cursor-pointer transition-opacity hover:opacity-90"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
