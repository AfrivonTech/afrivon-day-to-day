import React from 'react'
import { motion } from 'framer-motion'

export default function WorkoutAnimation() {
  return (
    <div className="w-48 h-48">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <motion.circle cx="50" cy="30" r="12" fill="#FDE68A"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
        />
        <motion.rect x="30" y="50" width="40" height="8" rx="3" fill="#60A5FA"
          animate={{ rotate: [0, -6, 0] }}
          transform-origin="50% 50%"
          transition={{ repeat: Infinity, duration: 1.2 }}
        />
      </svg>
    </div>
  )
}
