import { useEffect, useRef } from 'react'
import Sidebar from '../components/Sidebar'
import ChatHeader from '../components/ChatHeader'
import MessageList from '../components/MessageList'
import ChatInput from '../components/ChatInput'
import ErrorBanner from '../components/ErrorBanner'
import { useChat } from '../hooks/useChat'

export default function ChatPage() {
  const { messages, loading, error, send, reset, dismissError } = useChat()
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, loading])

  return (
    <div className="dark flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      <Sidebar onNewChat={reset} />

      <main className="relative flex flex-1 flex-col">
        {/* Ambient gradient backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(99,102,241,0.18),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_90%_100%,rgba(168,85,247,0.10),transparent_70%)]" />

        <ChatHeader />

        {error && <ErrorBanner message={error} onClose={dismissError} />}

        <div ref={scrollRef} className="relative flex-1 overflow-y-auto">
          <MessageList
            messages={messages}
            loading={loading}
            onPickSuggestion={send}
          />
        </div>

        <ChatInput onSend={send} disabled={loading} />
      </main>
    </div>
  )
}
