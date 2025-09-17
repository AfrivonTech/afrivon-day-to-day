import React from 'react'
import WorkoutAnimation from '../components/WorkoutAnimation'
import WorkoutCard from '../components/WorkoutCard'

export default function WorkoutsPage() {
  const workouts = [ { id: 'w1', name: 'Morning Routine' }, { id: 'w2', name: 'Stretch & Mobility' } ]

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Workouts</h1>
      <div className="grid gap-3">
        <div className="p-6 rounded-xl bg-white shadow flex items-center gap-4">
          <WorkoutAnimation />
          <div>
            <h3 className="font-semibold">Cartoon Routine</h3>
            <p className="text-sm text-gray-600">Animated preview for your daily routine.</p>
          </div>
        </div>

        <div className="space-y-2">
          {workouts.map(w => <WorkoutCard key={w.id} name={w.name} />)}
        </div>
      </div>
    </div>
  )
}
