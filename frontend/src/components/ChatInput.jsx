import { useEffect, useRef, useState } from 'react'
import { Paperclip, Send } from 'lucide-react'

export default function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  // Auto-grow up to a max height
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 160) + 'px'
  }, [value])

  const handleSubmit = (e) => {
    e?.preventDefault?.()
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const canSend = value.trim().length > 0 && !disabled

  return (
    <div className="relative z-10 border-t border-slate-800/80 bg-slate-950/60 px-4 py-4 backdrop-blur-xl sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full max-w-3xl items-end gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 p-2 shadow-2xl shadow-black/40 ring-1 ring-white/5 transition-colors focus-within:border-indigo-500/50 focus-within:ring-indigo-500/20"
      >
        <button
          type="button"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
          tabIndex={-1}
          aria-label="Attach (coming soon)"
        >
          <Paperclip className="h-4 w-4" />
        </button>

        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask SmartCampus anything…"
          className="max-h-40 flex-1 resize-none bg-transparent px-1 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={!canSend}
          className="group grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30 transition-all hover:scale-105 hover:shadow-indigo-500/50 active:scale-95 disabled:cursor-not-allowed disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 disabled:shadow-none disabled:hover:scale-100"
          aria-label="Send message"
        >
          <Send className="h-4 w-4 transition-transform group-enabled:group-hover:-translate-y-0.5 group-enabled:group-hover:translate-x-0.5" />
        </button>
      </form>

      <p className="mx-auto mt-2 max-w-3xl text-center text-[11px] text-slate-500">
        SmartCampus AI can make mistakes. Press{' '}
        <kbd className="rounded bg-slate-800 px-1 py-0.5 text-[10px] text-slate-300">
          Enter
        </kbd>{' '}
        to send,{' '}
        <kbd className="rounded bg-slate-800 px-1 py-0.5 text-[10px] text-slate-300">
          Shift+Enter
        </kbd>{' '}
        for a new line.
      </p>
    </div>
  )
}
