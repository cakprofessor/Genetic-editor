import { useState } from 'react'
import { apiFetch } from '../api.js';

export default function TraitLink() {
  const [trait, setTrait] = useState('');
  const [mutation, setMutation] = useState('');
  const [fromTrait, setFromTrait] = useState([]);
  const [fromMutation, setFromMutation] = useState([]);

  const getMutations = async () => {
    try {
      const data = await apiFetch('/api/traitlink/from-trait', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trait })
      });
      setFromTrait(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Trait lookup error', err);
    }
  };

  const getTraits = async () => {
    try {
      const data = await apiFetch('/api/traitlink/from-mutation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mutation })
      });
      setFromMutation(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Mutation lookup error', err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">🔁 Trait ⇄ Mutation</h1>

      <div className="mt-4">
        <input
          className="border p-2 w-full mb-2"
          placeholder="Trait (e.g. immunity)"
          value={trait}
          onChange={e => setTrait(e.target.value)}
        />
        <button onClick={getMutations} className="bg-blue-600 text-white px-4 py-2">Get Mutations</button>
        <ul className="mt-2 list-disc ml-6">{fromTrait.map((m, i) => <li key={i}>{m}</li>)}</ul>
      </div>

      <div className="mt-6">
        <input
          className="border p-2 w-full mb-2"
          placeholder="Mutation (e.g. BRCA1_mutation)"
          value={mutation}
          onChange={e => setMutation(e.target.value)}
        />
        <button onClick={getTraits} className="bg-green-600 text-white px-4 py-2">Get Traits</button>
        <ul className="mt-2 list-disc ml-6">{fromMutation.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </div>
    </div>
  );
}