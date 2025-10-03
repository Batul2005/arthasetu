import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const auth = useAuth()
  const nav = useNavigate()

  function submit(e){
    e.preventDefault()
    const ok = auth.login(email, password)
    if(ok) nav('/dashboard')
    else setErr('Invalid email or password')
  }

  return (
    <div className="auth-card">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" value={email} onChange={e=> setEmail(e.target.value)} required />
        <input placeholder="Password" value={password} onChange={e=> setPassword(e.target.value)} type="password" required />
        <button type="submit">Login</button>
      </form>
      {err && <div className="error">{err}</div>}
    </div>
  )
}
