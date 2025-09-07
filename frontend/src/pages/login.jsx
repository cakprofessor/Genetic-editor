import React, { useState } from 'react'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const login = async () => {
    const res = await axios.post('http://localhost:5000/api/auth/login', {
      email, password
    })
    localStorage.setItem('token', res.data.token)
    alert('Login successful')
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow">
      <h1 className="text-xl font-bold mb-4">Login</h1>
      <input className="border p-2 w-full mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className="border p-2 w-full mb-4" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={login} className="bg-blue-600 text-white px-4 py-2 w-full">Login</button>
    </div>
  )
}
