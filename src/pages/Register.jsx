import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function Register(){
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const auth = useAuth()
  const nav = useNavigate()

  function submit(e){
    e.preventDefault()
    const user = {
      id: Date.now(),
      firstName,
      email,
      password,
      phone,
      accounts: [
        { accNo: 'AS' + Date.now(), startingBalance: 0, balance: 0, transactions: [] }
      ],
      createdAt: new Date().toISOString()
    }
    const res = auth.register(user)
    if(res.ok) nav('/dashboard')
    else alert(res.msg)
  }

  return (
    <div className="auth-card">
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="First name" value={firstName} onChange={e=> setFirstName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e=> setEmail(e.target.value)} required />
        <input placeholder="Phone" value={phone} onChange={e=> setPhone(e.target.value)} />
        <input placeholder="Password" value={password} onChange={e=> setPassword(e.target.value)} type="password" required />
        <button type="submit">Create account</button>
      </form>
    </div>
  )
}
