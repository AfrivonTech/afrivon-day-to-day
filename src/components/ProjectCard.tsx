import React from 'react'

export default function ProjectCard({ title, hours }: { title: string; hours?: number }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-gray-500">{hours ?? 0} hrs</div>
        </div>
        <div className="text-sm text-gray-400">Open</div>
      </div>
    </div>
  )
}
