import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-sky-400 to-cyan-400 text-white rounded-xl p-8 shadow-lg mb-6">
      <div className="max-w-4xl mx-auto grid gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Afrivon Day-to-Day</h1>
          <p className="mt-2 text-sky-100 max-w-2xl">A lightweight progressive planner for your tasks, projects, and daily routines — installable as a PWA and designed for focus.</p>
        </div>

        <div className="flex gap-3">
          <Link to="/projects" className="px-4 py-2 bg-white/20 rounded backdrop-blur-sm hover:bg-white/30">Create Project</Link>
          <Link to="/calendar" className="px-4 py-2 bg-white text-sky-700 rounded font-semibold hover:brightness-95">Open Calendar</Link>
        </div>
      </div>
    </section>
  )
}
