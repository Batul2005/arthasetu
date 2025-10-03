import React from 'react'

export default function Profile() {
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null')

  if (!user) 
    return (
      <div className="page" style={{padding: '20px'}}>
        <h3>Please login to view your profile</h3>
      </div>
    )

  return (
    <div className="page" style={{padding: '20px'}}>
      <h2>Profile</h2>
      <div style={{marginTop: '15px'}}>
        <p><strong>Name:</strong> {user.firstName} {user.lastName || ''}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
      </div>
      <div style={{marginTop: '15px'}}>
        <h3>Accounts:</h3>
        {user.accounts && user.accounts.length > 0 ? (
          <ul style={{paddingLeft: '20px'}}>
            {user.accounts.map(a => (
              <li key={a.accNo}>Account No: {a.accNo} — Balance: ₹{a.balance}</li>
            ))}
          </ul>
        ) : (
          <p>No accounts available</p>
        )}
      </div>
    </div>
  )
}
