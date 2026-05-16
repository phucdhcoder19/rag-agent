import { GraduationCap } from 'lucide-react'

export default function TypingIndicator() {
  return (
    <div className="flex animate-fade-in items-center gap-3">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30">
        <GraduationCap className="h-4 w-4 text-white" />
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-slate-900/70 px-4 py-3 ring-1 ring-slate-800">
        <Dot delay="0s" />
        <Dot delay="0.15s" />
        <Dot delay="0.3s" />
      </div>
    </div>
  )
}

function Dot({ delay }) {
  return (
    <span
      className="block h-2 w-2 rounded-full bg-slate-400 animate-typing-dot"
      style={{ animationDelay: delay }}
    />
  )
}
