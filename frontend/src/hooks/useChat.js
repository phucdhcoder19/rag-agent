import { useCallback, useState } from 'react'
import { sendMessage } from '../api/chat'

function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function useChat() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const send = useCallback(
    async (text) => {
      const trimmed = text.trim()
      if (!trimmed || loading) return

      setMessages((prev) => [
        ...prev,
        { id: uid(), role: 'user', content: trimmed },
      ])
      setError(null)
      setLoading(true)

      try {
        const answer = await sendMessage(trimmed)
        setMessages((prev) => [
          ...prev,
          { id: uid(), role: 'assistant', content: answer },
        ])
      } catch (err) {
        setError(err.message || 'Something went wrong. Please try again.')
      } finally {
        setLoading(false)
      }
    },
    [loading],
  )

  const reset = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  const dismissError = useCallback(() => setError(null), [])

  return { messages, loading, error, send, reset, dismissError }
}
