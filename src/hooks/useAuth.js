import { useState, useEffect } from 'react'

export default function useAuth(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('currentUser')||'null'))
  useEffect(()=>{
    function onStorage(){ setUser(JSON.parse(localStorage.getItem('currentUser')||'null')) }
    window.addEventListener('storage', onStorage)
    return ()=> window.removeEventListener('storage', onStorage)
  },[])

  function login(email, password){
    const users = JSON.parse(localStorage.getItem('users')||'[]')
    const u = users.find(x=> x.email===email && x.password===password)
    if(u){ localStorage.setItem('currentUser', JSON.stringify(u)); setUser(u); return true }
    return false
  }
  function register(u){
    const users = JSON.parse(localStorage.getItem('users')||'[]')
    if(users.find(x=> x.email===u.email)) return { ok:false, msg:'Email exists' }
    users.push(u)
    localStorage.setItem('users', JSON.stringify(users))
    localStorage.setItem('currentUser', JSON.stringify(u))
    setUser(u)
    return { ok:true }
  }
  function logout(){ localStorage.removeItem('currentUser'); setUser(null) }

  return { user, login, register, logout }
}
