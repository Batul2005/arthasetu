export const save = (key, value) => localStorage.setItem(key, JSON.stringify(value))
export const load = (key, defaultValue = null) => {
  const v = localStorage.getItem(key)
  if (!v) return defaultValue
  try { return JSON.parse(v) } catch { return defaultValue }
}
