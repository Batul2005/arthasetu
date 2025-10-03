import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import LanguageSelector from './LanguageSelector'

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('currentUser') || 'null');

  function handleLogout() {
    localStorage.removeItem('currentUser');
    navigate('/');
    window.location.reload();
  }

  return (
    <nav className="nav" style={{padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backdropFilter: 'blur(10px)', background: 'rgba(0,0,0,0.6)'}}>
      {/* Left side: Brand & Navigation */}
      <div className="nav-left" style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
        <Link to="/" className="brand" style={{fontWeight: 'bold', fontSize: '1.3rem', color: '#fff'}}>ArthaSetu</Link>
        <Link to="/dashboard" style={{color: '#fff', fontWeight: '500'}}>Dashboard</Link>
        <Link to="/dashboard/passbook" style={{color: '#fff', fontWeight: '500'}}>Passbook</Link>
        {user && <Link to="/profile" style={{color: '#fff', fontWeight: '500'}}>Profile</Link>}
        <Link to="/contact" style={{color: '#fff', fontWeight: '500'}}>Contact</Link>
      </div>

      {/* Right side: Language, Theme & User */}
      <div className="nav-right" style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
        <LanguageSelector />
        <ThemeToggle />
        {user ? (
          <>
            <span className="hello" style={{color: '#fff'}}>Hello, {user.firstName}</span>
            <button onClick={handleLogout} className="btn-link" style={{color: '#f39c12', background: 'transparent', border: 'none', cursor: 'pointer'}}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{color: '#fff'}}>Login</Link>
            <Link to="/register" style={{color: '#fff'}}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
