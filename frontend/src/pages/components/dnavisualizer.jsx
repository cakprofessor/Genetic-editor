import React from 'react'

export default function DNAVisualizer({ sequence }) {
  const colorMap = {
    A: 'text-red-500',
    T: 'text-blue-500',
    G: 'text-green-500',
    C: 'text-yellow-500'
  }

  return (
    <div className="mt-4 font-mono text-lg flex flex-wrap gap-1">
      {sequence.split('').map((nuc, i) => (
        <span key={i} className={colorMap[nuc] || 'text-gray-600'}>
          {nuc}
        </span>
      ))}
    </div>
  )
}
