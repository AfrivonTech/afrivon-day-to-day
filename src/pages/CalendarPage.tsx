import React from 'react'
import { Calendar, dateFnsLocalizer, Event } from 'react-big-calendar'
// drag and drop addon
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop'
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css'
import { format, parse, startOfWeek, getDay, addHours } from 'date-fns'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { useStore } from '../state/store'
import Modal from '../components/ui/Modal'

const locales = {}
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales })

const DnDCalendar = withDragAndDrop(Calendar as any)

export default function CalendarPage() {
  const tasks = useStore(s => s.tasks)
  const updateTask = useStore(s => s.updateTask)
  const addTask = useStore(s => s.addTask)

  const events = tasks
    .filter(t => t.scheduledAt)
    .map(t => {
      const start = new Date(t.scheduledAt!)
      const end = addHours(start, 1)
      return { id: t.id, title: t.title, start, end }
    })

  const [open, setOpen] = React.useState(false)
  const [selected, setSelected] = React.useState<any>(null)
  const [dt, setDt] = React.useState('')

  const onSelectEvent = (ev: Event) => {
    setSelected(ev)
    setDt((ev as any).start.toISOString().slice(0,16))
    setOpen(true)
  }

  const onEventDrop = ({ event, start, end }: any) => {
    // event.id corresponds to task id
    if (!event || !start) return
    updateTask((event as any).id, { scheduledAt: new Date(start).toISOString() })
  }

  const deleteTask = useStore(s => s.deleteTask)

  const [recentlyDeleted, setRecentlyDeleted] = React.useState<any | null>(null)
  const undoTimerRef = React.useRef<number | null>(null)

  const save = () => {
    if (!selected) return
    const newDate = new Date(dt)
    updateTask((selected as any).id, { scheduledAt: newDate.toISOString(), title: (selected as any).title })
    setOpen(false)
  }

  const remove = () => {
    if (!selected) return
    const orig = tasks.find(t => t.id === (selected as any).id) || null
    setRecentlyDeleted(orig)
    deleteTask((selected as any).id)
    setOpen(false)

    // start undo timer
    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current)
    undoTimerRef.current = window.setTimeout(() => {
      setRecentlyDeleted(null)
      undoTimerRef.current = null
    }, 6000)
  }

  const undo = () => {
    if (!recentlyDeleted) return
    const { id, ...rest } = recentlyDeleted
    addTask(rest)
    setRecentlyDeleted(null)
    if (undoTimerRef.current) { window.clearTimeout(undoTimerRef.current); undoTimerRef.current = null }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Calendar</h1>
      <div style={{ height: 600 }} className="bg-white rounded-xl shadow p-2">
        <DnDCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          onSelectEvent={onSelectEvent}
          onEventDrop={onEventDrop}
        />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={selected?.title}>
        <div className="space-y-2">
          <label className="text-sm">Title</label>
          <input type="text" value={(selected as any)?.title || ''} onChange={e => setSelected((s: any) => ({ ...s, title: e.target.value }))} className="w-full p-2 border rounded" />

          <label className="text-sm">Scheduled at</label>
          <input type="datetime-local" value={dt} onChange={e => setDt(e.target.value)} className="w-full p-2 border rounded" />

          <div className="flex justify-between gap-2 mt-2">
            <button onClick={remove} className="px-3 py-1 bg-red-100 text-red-600 rounded">Delete</button>
            <div className="flex gap-2">
              <button onClick={() => setOpen(false)} className="px-3 py-1 border rounded">Cancel</button>
              <button onClick={save} className="px-3 py-1 bg-sky-500 text-white rounded">Save</button>
            </div>
          </div>
        </div>
      </Modal>

      {recentlyDeleted && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded shadow-lg flex items-center gap-4">
          <div>Event deleted.</div>
          <button onClick={undo} className="underline">Undo</button>
        </div>
      )}
    </div>
  )
}
