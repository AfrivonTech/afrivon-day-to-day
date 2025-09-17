import React from 'react'

type Toast = { id: string; message: string; actionLabel?: string; action?: () => void }

const ToastContext = React.createContext<{ push: (t: Omit<Toast,'id'>) => void } | null>(null)

export function useToast(){
  const ctx = React.useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}

export default function ToastProvider({ children }: { children: React.ReactNode }){
  const [toasts, setToasts] = React.useState<Toast[]>([])

  const push = (t: Omit<Toast,'id'>) => {
    const id = `toast_${Date.now().toString(36)}`
    setToasts(s => [...s, { id, ...t }])
    // auto remove after 6s
    window.setTimeout(() => setToasts(s => s.filter(x => x.id !== id)), 6000)
  }

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col gap-2 z-50">
        {toasts.map(t => (
          <div key={t.id} className="bg-gray-900 text-white px-4 py-2 rounded shadow flex items-center gap-4">
            <div>{t.message}</div>
            {t.action && <button onClick={t.action} className="underline">{t.actionLabel || 'Action'}</button>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
