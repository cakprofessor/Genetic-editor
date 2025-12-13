import React, { useState } from 'react'
import DNAVisualizer from '../components/DNAVisualizer'
import { apiFetch } from '../api';

export default function Editor() {
  const [sequence, setSequence] = useState('ATGCGTACCGTTAGGCT')

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">🧬 DNA Editor</h1>
      <textarea
        className="w-full h-32 border p-2 font-mono"
        value={sequence}
        onChange={e => setSequence(e.target.value)}
      />
      <DNAVisualizer sequence={sequence} />
    </div>
  )
}
