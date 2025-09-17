import create from 'zustand'

export type Task = {
  id: string
  title: string
  completed?: boolean
  projectId?: string | null
  scheduledAt?: string | null // ISO date string when this task is planned
}

export type Project = {
  id: string
  title: string
  description?: string
  estimatedHours?: number
}

export type Workout = {
  id: string
  name: string
  durationMinutes?: number
}

type State = {
  tasks: Task[]
  projects: Project[]
  workouts: Workout[]
  addTask: (t: Omit<Task, 'id'>) => Task
  updateTask: (id: string, patch: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
  addProject: (p: Omit<Project, 'id'>) => Project
  projectsSet: (projects: Project[]) => void
}

const load = <T,>(k: string, def: T) => {
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) as T : def } catch { return def }
}

const save = (k: string, v: any) => {
  try { localStorage.setItem(k, JSON.stringify(v)) } catch {}
}

const makeId = (prefix = '') => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`

export const useStore = create<State>((set, get) => ({
  tasks: load<Task[]>('tasks', []),
  projects: load<Project[]>('projects', []),
  workouts: load<Workout[]>('workouts', []),
  addTask: (t) => {
    const task: Task = { id: makeId('t_'), ...t }
    set(state => {
      const tasks = [...state.tasks, task]
      save('tasks', tasks)
      return { tasks }
    })
    return task
  },
  updateTask: (id, patch) => set(state => {
    const tasks = state.tasks.map(ts => ts.id === id ? { ...ts, ...patch } : ts)
    save('tasks', tasks)
    return { tasks }
  }),
  deleteTask: (id) => set(state => {
    const tasks = state.tasks.filter(t => t.id !== id)
    save('tasks', tasks)
    return { tasks }
  }),
  toggleTask: (id) => set(state => {
    const tasks = state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    save('tasks', tasks)
    return { tasks }
  }),
  addProject: (p) => {
    const project: Project = { id: makeId('p_'), ...p }
    set(state => {
      const projects = [...state.projects, project]
      save('projects', projects)
      return { projects }
    })
    return project
  },
  projectsSet: (projects) => set(() => { save('projects', projects); return { projects } }),
}))
