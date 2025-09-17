import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 py-6 text-sm text-gray-500">
      <div className="max-w-4xl mx-auto text-center">© {new Date().getFullYear()} Afrivon — Built for focused days.</div>
    </footer>
  )
}
