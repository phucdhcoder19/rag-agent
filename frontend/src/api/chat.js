const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export async function sendMessage(message) {
  const res = await fetch(`${API_URL}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  })

  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`)
  }

  const data = await res.json()
  return data.answer
}
