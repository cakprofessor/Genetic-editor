import React from 'react'
import { Routes, Route, Link } from 'react-router-dom';
import Predictor from './predictor';
import GeneLibrary from './GeneLibrary';
import CRISPR from './crispr';
import Login from './login';
import TraitLink from './traitlink';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f0f0' }}>
      <header style={{ backgroundColor: '#2563eb', color: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '64rem', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Genetic AI Assistant</h1>
          <nav style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'white' }}>Home</Link>
            <Link to="/predict" style={{ textDecoration: 'none', color: 'white' }}>Clinical Predictor</Link>
            <Link to="/gene-library" style={{ textDecoration: 'none', color: 'white' }}>Gene Library</Link>
            <Link to="/crispr" style={{ textDecoration: 'none', color: 'white' }}>CRISPR</Link>
            <Link to="/traitlink" style={{ textDecoration: 'none', color: 'white' }}>Trait Link</Link>
            <Link to="/login" style={{ textDecoration: 'none', color: 'white' }}>Login</Link>
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: '64rem', margin: '0 auto', padding: '1.5rem' }}>
        <Routes>
          <Route path="/" element={
            <div style={{ textAlign: 'center' }}>
              <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1f2937' }}>Personal genomics, decoded.</h2>
              <p style={{ maxWidth: '28rem', margin: '0 auto 2rem', color: '#4b5563' }}>
                Paste your variant list and get real‑time ClinVar‑based risk insights, backed by peer‑reviewed data.
              </p>
              <Link to="/predict" style={{ backgroundColor: '#2563eb', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.25rem', textDecoration: 'none' }}>Try it now</Link>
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