import { BookOpen, Calendar, MapPin, Sparkles } from 'lucide-react'

const SUGGESTIONS = [
  {
    icon: MapPin,
    label: 'Find a room',
    prompt: 'Where is room A101 and what is it used for?',
  },
  {
    icon: Calendar,
    label: 'Class schedule',
    prompt: "What's the schedule for student SV001 today?",
  },
  {
    icon: BookOpen,
    label: 'Campus policy',
    prompt: 'What are the library borrowing rules?',
  },
]

export default function EmptyState({ onPick }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col items-center justify-center px-6 py-12 text-center">
      <div className="grid h-16 w-16 animate-fade-in place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-2xl shadow-indigo-500/40">
        <Sparkles className="h-7 w-7 text-white" />
      </div>

      <h2 className="mt-6 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
        How can I help you today?
      </h2>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        Ask about classroom availability, your class schedule, or campus
        policies. SmartCampus AI is here to help.
      </p>

      <div className="mt-10 grid w-full gap-3 sm:grid-cols-3">
        {SUGGESTIONS.map((s) => (
          <SuggestionCard
            key={s.label}
            icon={s.icon}
            label={s.label}
            prompt={s.prompt}
            onClick={() => onPick?.(s.prompt)}
          />
        ))}
      </div>
    </div>
  )
}

function SuggestionCard({ icon: Icon, label, prompt, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-slate-900/80 hover:shadow-xl hover:shadow-indigo-500/10 active:translate-y-0"
    >
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-slate-800/70 ring-1 ring-slate-700 transition-colors group-hover:bg-indigo-500/10 group-hover:ring-indigo-500/30">
        <Icon className="h-4 w-4 text-indigo-400 transition-transform group-hover:scale-110" />
      </div>
      <p className="mt-3 text-sm font-medium text-slate-200">{label}</p>
      <p className="mt-1 line-clamp-2 text-xs text-slate-500">{prompt}</p>
    </button>
  )
}
