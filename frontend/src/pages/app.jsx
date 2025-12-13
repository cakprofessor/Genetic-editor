// ...existing code...
import React from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Genetic AI Assistant</h1>
          <nav className="space-x-6">
            <Link to="/predict" className="hover:text-[color:var(--brand)]">Clinical Predictor</Link>
            <Link to="/gene-library" className="hover:text-[color:var(--brand)]">Gene Library</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center text-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">Personal genomics, decoded.</h2>
          <p className="max-w-xl mx-auto mb-8">
            Paste your variant list and get real‑time ClinVar‑based risk insights, backed by peer‑reviewed data.
          </p>
          <Link to="/predict" className="btn">Try it now</Link>
        </div>
      </main>
    </div>
  );
}
// ...existing code...