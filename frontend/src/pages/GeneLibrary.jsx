import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function GeneLibrary() {
  const [genes, setGenes] = useState([])

  useEffect(() => {
    axios.get('http://localhost:5000/api/genes')
      .then(res => setGenes(res.data))
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">🧬 Gene Library</h1>
      <ul className="mt-4 space-y-4">
        {genes.map(g => (
          <li key={g.id} className="bg-white p-4 shadow rounded">
            <div className="font-semibold">{g.name} ({g.species})</div>
            <div className="text-sm text-gray-500 mt-1">{g.traits.join(', ')}</div>
            <pre className="mt-2 text-sm">{g.sequence}</pre>
          </li>
        ))}
      </ul>
    </div>
  )
}
