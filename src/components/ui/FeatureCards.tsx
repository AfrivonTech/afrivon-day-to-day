import React from 'react'

const features = [
  { title: 'Tasks', desc: 'Quick add, edit, and complete tasks with local persistence.' },
  { title: 'Calendar', desc: 'See your plan mapped to a calendar automatically.' },
  { title: 'Projects', desc: 'Create projects and distribute time across days.' },
]

export default function FeatureCards(){
  return (
    <div className="grid sm:grid-cols-3 gap-4 mb-6">
      {features.map(f => (
        <div key={f.title} className="p-4 bg-white rounded-lg shadow">
          <div className="font-semibold">{f.title}</div>
          <div className="text-sm text-gray-500">{f.desc}</div>
        </div>
      ))}
    </div>
  )
}
