import EmptyState from './EmptyState'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'

export default function MessageList({ messages, loading, onPickSuggestion }) {
  if (messages.length === 0 && !loading) {
    return <EmptyState onPick={onPickSuggestion} />
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8 sm:px-6">
      {messages.map((m) => (
        <MessageBubble key={m.id} role={m.role} content={m.content} />
      ))}
      {loading && <TypingIndicator />}
    </div>
  )
}
