import { GraduationCap, Sparkles } from 'lucide-react'

export default function ChatHeader() {
  return (
    <header className="relative z-10 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/40 px-4 py-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-indigo-500/30 md:hidden">
          <GraduationCap className="h-4 w-4 text-white" />
        </div>
        <div>
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-100">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            SmartCampus Assistant
          </h2>
          <p className="text-xs text-slate-400">
            Rooms · schedules · campus policies
          </p>
        </div>
      </div>

      <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        Online
      </span>
    </header>
  )
}
