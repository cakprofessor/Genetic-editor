import { useState } from 'react';
import { apiFetch } from '../api';

export default function Predictor() {
  const [rsids, setRsids] = useState('');
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rsids })
      });
      setResult(data);
    } catch (err) {
      console.error('Predictor API error', err);
      alert('Prediction failed');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Clinical Predictor</h1>
      <form onSubmit={submit}>
        <textarea value={rsids} onChange={e => setRsids(e.target.value)} className="w-full h-32 border p-2" placeholder="rsid1,rsid2,..."></textarea>
        <button type="submit" className="btn mt-2">Predict</button>
      </form>
      {result && <pre className="mt-4">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}import { useState } from 'react';
import { apiFetch } from '../api';

export default function Predictor() {
  const [rsids, setRsids] = useState('');
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rsids })
      });
      setResult(data);
    } catch (err) {
      console.error('Predictor API error', err);
      alert('Prediction failed');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Clinical Predictor</h1>
      <form onSubmit={submit}>
        <textarea value={rsids} onChange={e => setRsids(e.target.value)} className="w-full h-32 border p-2" placeholder="rsid1,rsid2,..."></textarea>
        <button type="submit" className="btn mt-2">Predict</button>
      </form>
      {result && <pre className="mt-4">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}import { useState } from 'react';
import { apiFetch } from '../api';

export default function Predictor() {
  const [rsids, setRsids] = useState('');
  const [result, setResult] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rsids })
      });
      setResult(data);
    } catch (err) {
      console.error('Predictor API error', err);
      alert('Prediction failed');
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Clinical Predictor</h1>
      <form onSubmit={submit}>
        <textarea value={rsids} onChange={e => setRsids(e.target.value)} className="w-full h-32 border p-2" placeholder="rsid1,rsid2,..."></textarea>
        <button type="submit" className="btn mt-2">Predict</button>
      </form>
      {result && <pre className="mt-4">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}