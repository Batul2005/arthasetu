import React from 'react'
import { getAccounts, computeBalance } from '../utils/banking'

export default function Passbook(){
  const accounts = getAccounts()
  const acc = accounts[0]

  function computeRunning(transactions, starting=0){
    const running = []
    let bal = starting
    // transactions stored newest first; for running we need oldest-first
    const oldestFirst = [...transactions].reverse()
    for(const t of oldestFirst){
      if(t.type === 'deposit' || t.type === 'transfer-in') bal += Number(t.amount)
      else bal -= Number(t.amount)
      running.push({ ...t, runningBalance: bal })
    }
    return running // oldest->newest with running balances
  }

  return (
    <div className="page">
      <h2>Passbook</h2>
      {!acc && <p>No account found</p>}
      {acc && (
        <>
          <h3>Account: {acc.accNo} — Balance: ₹ {acc.balance}</h3>
          <table className="passbook">
            <thead><tr><th>Date</th><th>Type</th><th>Amount</th><th>Balance</th><th>Description</th></tr></thead>
            <tbody>
              {computeRunning(acc.transactions, acc.startingBalance || 0).map((t,i)=> (
                <tr key={t.id || i}>
                  <td>{new Date(t.date).toLocaleString()}</td>
                  <td>{t.type}</td>
                  <td>{t.amount}</td>
                  <td>{t.runningBalance}</td>
                  <td>{t.description || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  )
}
