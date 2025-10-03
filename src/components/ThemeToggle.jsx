import React, { useEffect, useState } from 'react'

export default function ThemeToggle(){
  const [theme, setTheme] = useState(localStorage.getItem('theme') || document.documentElement.getAttribute('data-theme') || 'light')

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  },[theme])

  return (
    <button onClick={()=> setTheme(theme==='light'? 'dark' : 'light')} aria-label="toggle-theme">
      {theme==='light' ? '🌞' : '🌙'}
    </button>
  )
}
