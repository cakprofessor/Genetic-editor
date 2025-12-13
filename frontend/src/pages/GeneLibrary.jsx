import React, { useEffect, useState } from 'react'
import { apiFetch } from '../api';
// ... call:
const genes = await apiFetch('/api/genes');

export default function GeneLibrary() {
  const [genes, setGenes] = useState([]);

  useEffect(() => {
    let mounted = true;
    apiFetch('/api/genes')
      .then(data => { if (mounted) setGenes(data); })
      .catch(err => console.error('GeneLibrary API error', err));
    return () => { mounted = false; };
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Gene Library</h1>
      <ul>
        {genes.map(g => <li key={g.id}>{g.symbol || g.name}</li>)}
      </ul>
    </div>
  );
}