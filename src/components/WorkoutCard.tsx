import React from 'react'

export default function WorkoutCard({ name }: { name: string }) {
  return (
    <div className="p-3 bg-white rounded-lg shadow-sm flex items-center gap-3">
      <div className="w-12 h-12 bg-gray-100 rounded-md" />
      <div className="flex-1">
        <div className="font-medium">{name}</div>
        <div className="text-sm text-gray-500">30 min</div>
      </div>
      <div className="text-sm text-gray-400">Start</div>
    </div>
  )
}
