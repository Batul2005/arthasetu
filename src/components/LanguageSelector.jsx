import React, { useState, useEffect } from 'react'
import { setLanguage, getLanguage } from '../utils/translator'

export default function LanguageSelector(){
  const [lang, setLang] = useState(getLanguage())
  useEffect(()=> setLanguage(lang), [lang])
  return (
    <select value={lang} onChange={e=> setLang(e.target.value)} aria-label="language-select">
      <option value="en">EN</option>
      <option value="hi">HI</option>
      <option value="kn">KN</option>
    </select>
  )
}
