import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CalendarPage from './pages/CalendarPage'
import ProjectsPage from './pages/ProjectsPage'
import WorkoutsPage from './pages/WorkoutsPage'
import Header from './components/ui/Header'
import Sidebar from './components/ui/Sidebar'

export default function App() {
  React.useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker?.register('/service-worker.js').catch(() => {})
    }
  }, [])

  const [open, setOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header onToggle={() => setOpen(o => !o)} />
      <div className="max-w-6xl mx-auto p-4 flex gap-6">
        <Sidebar open={open} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/workouts" element={<WorkoutsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
