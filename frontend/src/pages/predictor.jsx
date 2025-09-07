import React, { useState } from 'react'
import axios from 'axios'

export default function Predictor(){
  const [text, setText] = useState('')
  const [result, setResult] = useState(null)

  const submit = async () =>{
    const rsids = text.split(/[\s,]+/).filter(Boolean)
    const { data } = await axios.post('/api/predict', { rsids })
    setResult(data)
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Clinical Predictor</h1>

      <textarea
        className="w-full h-40 p-3 border rounded-lg"
        placeholder="Enter RSIDs separated by commas or whitespace (e.g., rs429358 rs7412)"
        value={text}
        onChange={e=>setText(e.target.value)}
      />

      <button onClick={submit} className="btn mt-4">Analyse</button>

      {result && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Results</h2>
          <table className="w-full text-left border">
            <thead className="bg-slate-100">
              <tr><th className="p-2">RSID</th><th>Trait</th><th>Significance</th><th>Allele Freq</th></tr>
            </thead>
            <tbody>
              {result.variants.map(v=>(
                <tr key={v.rsid} className="border-t">
                  <td className="p-2">{v.rsid}</td>
                  <td>{v.trait}</td>
                  <td>{v.signif}</td>
                  <td>{v.allele_freq}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-4 font-bold">
            Overall risk: <span className={
              result.overall_risk==='high' ? 'text-red-600'
              : result.overall_risk==='moderate' ? 'text-yellow-600'
              : 'text-green-600'}>
              {result.overall_risk}
            </span>
          </p>
        </div>
      )}
    </div>
  )
}
