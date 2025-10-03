import React from 'react'
import { t } from '../utils/translator'

export default function Home(){
  return (
    <div className="page">
      <h1>{t('welcome')}</h1>
      <p>{t('appName')} — ARTHASETU app for Rural.</p>
    </div>
  )
}
