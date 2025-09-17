import React from 'react'
import { useStore } from '../state/store'

export default function ProjectsPage() {
  const addProject = useStore(s => s.addProject)
  const addTask = useStore(s => s.addTask)
  const projects = useStore(s => s.projects)

  const [title, setTitle] = React.useState('')
  const [desc, setDesc] = React.useState('')
  const [hours, setHours] = React.useState(4)
  const [blockHours, setBlockHours] = React.useState(1)

  const onCreate = () => {
    if (!title.trim()) return
    const project = addProject({ title: title.trim(), description: desc, estimatedHours: hours })

    // Distribution: create tasks of `blockHours` until estimated hours are exhausted.
    // Schedule on next weekdays, skipping weekends.
    const totalBlocks = Math.max(1, Math.ceil(hours / blockHours))
    let created = 0
    let day = new Date()
    while (created < totalBlocks) {
      // advance to next day for blocks after the first
      if (created > 0) day.setDate(day.getDate() + 1)
      // skip weekends
      const dow = day.getDay()
      if (dow === 0 || dow === 6) continue
      const blockNum = created + 1
      addTask({
        title: `${project.title} — Work block ${blockNum}`,
        completed: false,
        projectId: project.id,
        scheduledAt: new Date(day).toISOString(),
      })
      created++
    }

    setTitle(''); setDesc(''); setHours(4)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Projects</h1>
      <div className="p-4 bg-white rounded shadow">
        <div className="grid gap-2">
          <input className="p-2 border rounded" placeholder="Project title" value={title} onChange={e => setTitle(e.target.value)} />
          <textarea className="p-2 border rounded" placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
          <div className="flex items-center gap-2">
            <label className="text-sm">Estimated hours</label>
            <input type="number" className="p-2 border rounded w-24" value={hours} onChange={e => setHours(Number(e.target.value))} />
            <label className="text-sm">Hours per block</label>
            <input type="number" min={1} className="p-2 border rounded w-20" value={blockHours} onChange={e => setBlockHours(Number(e.target.value))} />
            <button onClick={onCreate} className="ml-auto px-4 py-2 bg-sky-500 text-white rounded">Create</button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {projects.length === 0 && <div className="p-4 bg-white rounded shadow">No projects yet</div>}
        {projects.map(p => (
          <div key={p.id} className="p-3 bg-white rounded shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-sm text-gray-500">{p.estimatedHours ?? 0} hrs</div>
              </div>
              <div className="text-sm text-gray-400">Open</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
