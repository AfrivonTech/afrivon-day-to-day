import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar({ open }: { open: boolean }){
  return (
    <aside className={`w-64 bg-white border-r p-4 ${open ? 'block' : 'hidden'} md:block`}>
      <div className="font-semibold text-lg mb-4">Afrivon</div>
      <nav className="flex flex-col gap-2">
        <Link to="/" className="px-3 py-2 rounded hover:bg-gray-100">Home</Link>
        <Link to="/calendar" className="px-3 py-2 rounded hover:bg-gray-100">Calendar</Link>
        <Link to="/projects" className="px-3 py-2 rounded hover:bg-gray-100">Projects</Link>
        <Link to="/workouts" className="px-3 py-2 rounded hover:bg-gray-100">Workouts</Link>
      </nav>
    </aside>
  )
}
