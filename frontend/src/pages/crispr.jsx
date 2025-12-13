import React, { useState } from 'react';
import { apiFetch } from '../api';

export default function CRISPR() {
  const [sequence, setSequence] = useState('');
  const [result, setResult] = useState(null);

  const suggest = async () => {
    try {
      const data = await apiFetch('/api/crispr/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence })
      });
      setResult(data);
    } catch (err) {
      console.error('CRISPR API error', err);
    }
  };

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
          <p><strong>Edit Window:</strong> {Array.isArray(result.edit_window) ? result.edit_window.join(' - ') : result.edit_window}</p>
        </div>
      )}
    </div>
  );
}