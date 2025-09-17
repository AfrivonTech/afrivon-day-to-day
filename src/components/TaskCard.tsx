import React from 'react'
import { useStore, Task } from '../state/store'
import Modal from './ui/Modal'
import { useToast } from './ui/ToastProvider'
import Button from './ui/Button'
import Card from './ui/Card'
import Input from './ui/Input'

export default function TaskCard({ task }: { task: Task }) {
  const toggle = useStore(s => s.toggleTask)
  const del = useStore(s => s.deleteTask)
  const update = useStore(s => s.updateTask)
  const add = useStore(s => s.addTask)
  const [editing, setEditing] = React.useState(false)
  const [value, setValue] = React.useState(task.title)
  const [confirmOpen, setConfirmOpen] = React.useState(false)

  React.useEffect(() => setValue(task.title), [task.title])

  const onSave = () => {
    const v = value.trim()
    if (!v) return
    update(task.id, { title: v })
    setEditing(false)
  }

  const confirmDelete = () => setConfirmOpen(true)

  const toast = useToast()

  const doDelete = () => {
    del(task.id)
    setConfirmOpen(false)

    toast.push({
      message: 'Task deleted',
      actionLabel: 'Undo',
      action: () => {
        const { id, ...rest } = task
        add(rest)
      }
    })
  }

  return (
    <Card className={`flex items-center gap-3 ${task.completed ? 'opacity-60' : ''}`}>
      <input type="checkbox" checked={!!task.completed} onChange={() => toggle(task.id)} className="w-5 h-5" />
      <div className="flex-1">
        {!editing ? (
          <div className="flex items-center justify-between">
            <div>
              <div className={`font-medium ${task.completed ? 'line-through text-neutral-400' : ''}`}>{task.title}</div>
              {task.scheduledAt && <div className="text-xs text-neutral-500">{new Date(task.scheduledAt).toLocaleString()}</div>}
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={() => setEditing(true)}>Edit</Button>
              <Button variant="danger" onClick={confirmDelete}>Delete</Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Input value={value} onChange={e => setValue(e.target.value)} />
            <Button variant="primary" onClick={onSave}>Save</Button>
            <Button onClick={() => { setEditing(false); setValue(task.title) }}>Cancel</Button>
          </div>
        )}
      </div>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Confirm delete">
        <div className="space-y-3">
          <div>Are you sure you want to delete this task?</div>
          <div className="flex justify-end gap-2">
            <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={doDelete}>Delete</Button>
          </div>
        </div>
      </Modal>
    </Card>
  )
}
