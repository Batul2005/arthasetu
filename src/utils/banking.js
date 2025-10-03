import { load, save } from './storage'

export function getAccounts(){
  const user = load('currentUser', null)
  return (user && user.accounts) || []
}

export function saveCurrentUser(user){
  save('currentUser', user)
  // update or save in users list
  const users = load('users', [])
  const idx = users.findIndex(u=> u.email===user.email)
  if(idx>=0) users[idx] = user; else users.push(user)
  save('users', users)
}

export function addTransaction(accNo, tx){
  const user = load('currentUser')
  if(!user) throw new Error('no user')
  const acc = user.accounts.find(a=> a.accNo===accNo)
  if(!acc) throw new Error('acc not found')
  acc.transactions.unshift(tx)
  acc.balance = computeBalance(acc.transactions, acc.startingBalance || 0)
  saveCurrentUser(user)
  return acc
}

export function computeBalance(transactions, startingBalance=0){
  return transactions.reduce((bal, t)=>{
    if(t.type==='deposit' || t.type==='transfer-in') return bal + Number(t.amount)
    return bal - Number(t.amount)
  }, startingBalance)
}

export function deposit(accNo, amount, description='Deposit'){
  if(Number(amount) <= 0) throw new Error('Invalid amount')
  const tx = { id: Date.now(), type:'deposit', amount: Number(amount), date: new Date().toISOString(), description }
  return addTransaction(accNo, tx)
}

export function withdraw(accNo, amount, description='Withdraw'){
  if(Number(amount) <= 0) throw new Error('Invalid amount')
  const user = load('currentUser')
  const acc = user.accounts.find(a=> a.accNo===accNo)
  const currentBal = acc ? acc.balance : 0
  if(Number(amount) > currentBal) throw new Error('Insufficient funds')
  const tx = { id: Date.now(), type:'withdraw', amount: Number(amount), date: new Date().toISOString(), description }
  return addTransaction(accNo, tx)
}

export function transfer(fromAcc, toAcc, amount, description='Transfer'){
  if(Number(amount) <= 0) throw new Error('Invalid amount')
  const user = load('currentUser')
  // allow transfer between accounts of same user or simulate between accounts if toAcc exists in same user
  const from = user.accounts.find(a=> a.accNo===fromAcc)
  const to = user.accounts.find(a=> a.accNo===toAcc)
  if(!from) throw new Error('Source account not found')
  if(!to) throw new Error('Target account not found')
  if(Number(amount) > from.balance) throw new Error('Insufficient funds')
  const txOut = { id: Date.now(), type:'transfer-out', amount: Number(amount), date: new Date().toISOString(), description, toAcc }
  const txIn = { id: Date.now()+1, type:'transfer-in', amount: Number(amount), date: new Date().toISOString(), description, fromAcc }
  addTransaction(fromAcc, txOut)
  addTransaction(toAcc, txIn)
}
