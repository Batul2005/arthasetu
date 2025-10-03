import en from '../locales/en.json'
import hi from '../locales/hi.json'
import kn from '../locales/kn.json'

const MAP = { en, hi, kn }
let current = localStorage.getItem('lang') || 'en'
export function setLanguage(lang){ if(MAP[lang]) current = lang; localStorage.setItem('lang', current) }
export function getLanguage(){ return localStorage.getItem('lang') || current }
export function t(key){
  const obj = MAP[current] || MAP['en']
  return key.split('.').reduce((o,k)=> (o && o[k]!==undefined)? o[k] : null, obj) || key
}
