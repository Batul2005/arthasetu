import React, { useEffect, useState } from 'react'
import useAuth from '../hooks/useAuth'
import { getAccounts, deposit, withdraw, transfer, saveCurrentUser } from '../utils/banking'

export default function Dashboard(){
  const auth = useAuth()
  const [accounts, setAccounts] = useState(getAccounts())
  const [fromAcc, setFromAcc] = useState(accounts[0]?.accNo || '')
  const [toAcc, setToAcc] = useState(accounts[0]?.accNo || '')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')

  useEffect(()=> {
    setAccounts(getAccounts())
    setFromAcc(prev => prev || (getAccounts()[0] && getAccounts()[0].accNo) || '')
    setToAcc(prev => prev || (getAccounts()[0] && getAccounts()[0].accNo) || '')
  }, [])

  function refresh(){
    setAccounts(getAccounts())
    // force hook update by reloading currentUser from storage
    const u = JSON.parse(localStorage.getItem('currentUser')||'null')
    if(u) saveCurrentUser(u)
  }

  function doDeposit(e){
    e.preventDefault()
    try{
      deposit(fromAcc, Number(amount), 'User deposit')
      setMessage('Deposit successful')
      setAmount('')
      refresh()
    }catch(err){ setMessage(err.message) }
  }

  function doWithdraw(e){
    e.preventDefault()
    try{
      withdraw(fromAcc, Number(amount), 'User withdraw')
      setMessage('Withdraw successful')
      setAmount('')
      refresh()
    }catch(err){ setMessage(err.message) }
  }

  function doTransfer(e){
    e.preventDefault()
    try{
      transfer(fromAcc, toAcc, Number(amount), 'User transfer')
      setMessage('Transfer successful')
      setAmount('')
      refresh()
    }catch(err){ setMessage(err.message) }
  }

  return (
    <div className="page">
      <h2>Dashboard</h2>

      <div className="cards">
        {accounts.map(a=> (
          <div className="card" key={a.accNo}>
            <h3>{a.accNo}</h3>
            <p>Balance: ₹ {a.balance}</p>
            <p>Transactions: {a.transactions.length}</p>
          </div>
        ))}
      </div>

      <section style={{marginTop:20}}>
        <h3>Banking Operations</h3>
        <form onSubmit={doDeposit} style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
          <label>
            From:
            <select value={fromAcc} onChange={e=> setFromAcc(e.target.value)}>
              {accounts.map(a=> <option key={a.accNo} value={a.accNo}>{a.accNo}</option>)}
            </select>
          </label>

          <label>
            Amount:
            <input type="number" value={amount} onChange={e=> setAmount(e.target.value)} required />
          </label>

          <button type="submit">Deposit</button>
          <button onClick={doWithdraw} style={{marginLeft:6}}>Withdraw</button>
        </form>

        <form onSubmit={doTransfer} style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap',marginTop:12}}>
          <label>
            From:
            <select value={fromAcc} onChange={e=> setFromAcc(e.target.value)}>
              {accounts.map(a=> <option key={a.accNo} value={a.accNo}>{a.accNo}</option>)}
            </select>
          </label>

          <label>
            To:
            <select value={toAcc} onChange={e=> setToAcc(e.target.value)}>
              {accounts.map(a=> <option key={a.accNo} value={a.accNo}>{a.accNo}</option>)}
            </select>
          </label>

          <label>
            Amount:
            <input type="number" value={amount} onChange={e=> setAmount(e.target.value)} required />
          </label>

          <button type="submit">Transfer</button>
        </form>

        {message && <div style={{marginTop:12}} className="error">{message}</div>}
      </section>
    </div>
  )
}
