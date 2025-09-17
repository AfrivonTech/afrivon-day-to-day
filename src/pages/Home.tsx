import React from 'react'
import { useStore } from '../state/store'
import TaskCard from '../components/TaskCard'
import Hero from '../components/ui/Hero'
import FeatureCards from '../components/ui/FeatureCards'
import Footer from '../components/ui/Footer'

export default function Home() {
  const tasks = useStore(s => s.tasks)
  const addTask = useStore(s => s.addTask)
  const [title, setTitle] = React.useState('')

  const onAdd = () => {
    if (!title.trim()) return
    addTask({ title: title.trim(), completed: false, projectId: null, scheduledAt: null })
    setTitle('')
  }

  return (
    <div className="space-y-6">
      <Hero />
      <FeatureCards />

      <section className="bg-white rounded-xl shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Quick add task</h2>
        <div className="flex gap-2">
          <input value={title} onChange={e => setTitle(e.target.value)} className="flex-1 p-2 border rounded" placeholder="New task" />
          <button onClick={onAdd} className="px-4 py-2 bg-sky-500 text-white rounded">Add</button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Your tasks</h2>
        {tasks.length === 0 && <div className="p-4 bg-white rounded shadow">No tasks yet</div>}
        {tasks.map(t => <TaskCard key={t.id} task={t} />)}
      </section>

      <Footer />
    </div>
  )
}
