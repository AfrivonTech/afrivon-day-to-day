import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'neutral' | 'danger'
}

export default function Button({ children, className = '', variant = 'neutral', ...props }: ButtonProps) {
  const variantClass = variant === 'primary' ? 'btn-primary' : variant === 'danger' ? 'btn-danger' : 'btn-neutral'
  return (
    <button {...props} className={`${variantClass} ${className}`}>
      {children}
    </button>
  )
}
