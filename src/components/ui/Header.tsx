import React from 'react'

export default function Header({ onToggle }: { onToggle: () => void }){
  return (
    <header className="bg-white/60 backdrop-blur-md sticky top-0 z-30 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex gap-4 items-center">
        <button onClick={onToggle} className="md:hidden px-2 py-1 border rounded">☰</button>
        <div className="font-semibold text-lg">Afrivon Day-to-Day</div>
        <div className="flex-1" />
        <div className="hidden md:flex gap-2">
          <a href="#" className="px-3 py-1 rounded hover:bg-gray-100">Quick add</a>
          <a href="#" className="px-3 py-1 rounded hover:bg-gray-100">Sync</a>
        </div>
      </div>
    </header>
  )
}
