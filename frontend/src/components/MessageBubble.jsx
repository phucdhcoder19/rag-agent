import { GraduationCap, User } from 'lucide-react'

export default function MessageBubble({ role, content }) {
  const isUser = role === 'user'

  return (
    <div
      className={`flex w-full animate-slide-up gap-3 ${
        isUser ? 'justify-end' : 'justify-start'
      }`}
    >
      {!isUser && <Avatar variant="ai" />}
      <div
        className={[
          'max-w-[82%] rounded-2xl px-4 py-3 text-[14px] leading-relaxed shadow-lg sm:text-sm',
          isUser
            ? 'rounded-br-md bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-indigo-500/30'
            : 'rounded-bl-md bg-slate-900/70 text-slate-100 ring-1 ring-slate-800 shadow-black/30',
        ].join(' ')}
      >
        <p className="whitespace-pre-wrap break-words">{content}</p>
      </div>
      {isUser && <Avatar variant="user" />}
    </div>
  )
}

function Avatar({ variant }) {
  if (variant === 'ai') {
    return (
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30">
        <GraduationCap className="h-4 w-4 text-white" />
      </div>
    )
  }
  return (
    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-800 ring-1 ring-slate-700">
      <User className="h-4 w-4 text-slate-300" />
    </div>
  )
}
