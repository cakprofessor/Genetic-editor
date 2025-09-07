import React, { useState } from 'react'
import axios from 'axios'

export default function CRISPR() {
  const [sequence, setSequence] = useState('')
  const [result, setResult] = useState(null)

  const suggest = async () => {
    const res = await axios.post('http://localhost:5000/api/crispr/suggest', { sequence })
    setResult(res.data)
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">🧪 CRISPR Tool</h1>
      <textarea
        value={sequence}
        onChange={e => setSequence(e.target.value)}
        className="w-full border p-2 h-28"
        placeholder="DNA sequence"
      />
      <button onClick={suggest} className="bg-green-600 text-white px-4 py-2 mt-2">Suggest gRNA</button>

      {result && (
        <div className="mt-4 text-sm">
          <p><strong>gRNA:</strong> {result.gRNA_target}</p>
          <p><strong>Cas Type:</strong> {result.cas_type}</p>
          <p><strong>Edit Window:</strong> {result.edit_window.join(' - ')}</p>
        </div>
      )}
    </div>
  )
}
