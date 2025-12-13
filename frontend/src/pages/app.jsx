import React from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import Predictor from './predictor';
import GeneLibrary from './GeneLibrary';
import CRISPR from './crispr';
import Login from './login';
import TraitLink from './traitlink';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white shadow">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Genetic AI Assistant</h1>
          <nav className="space-x-6">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/predict" className="hover:underline">Clinical Predictor</Link>
            <Link to="/gene-library" className="hover:underline">Gene Library</Link>
            <Link to="/crispr" className="hover:underline">CRISPR</Link>
            <Link to="/traitlink" className="hover:underline">Trait Link</Link>
            <Link to="/login" className="hover:underline">Login</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <Routes>
          <Route path="/" element={
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6 text-gray-800">Personal genomics, decoded.</h2>
              <p className="max-w-xl mx-auto mb-8 text-gray-600">
                Paste your variant list and get real‑time ClinVar‑based risk insights, backed by peer‑reviewed data.
              </p>
              <Link to="/predict" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">Try it now</Link>
            </div>
          } />
          <Route path="/predict" element={<Predictor />} />
          <Route path="/gene-library" element={<GeneLibrary />} />
          <Route path="/crispr" element={<CRISPR />} />
          <Route path="/traitlink" element={<TraitLink />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}