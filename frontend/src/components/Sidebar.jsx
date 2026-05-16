import {
  BookOpen,
  Calendar,
  GraduationCap,
  MapPin,
  MessageSquarePlus,
  Settings,
  Sparkles,
} from 'lucide-react'

export default function Sidebar({ onNewChat }) {
  return (
    <aside className="hidden md:flex h-full w-72 shrink-0 flex-col border-r border-slate-800/80 bg-slate-950/70 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-indigo-500/40">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-semibold tracking-tight text-slate-50">
            SmartCampus AI
          </h1>
          <p className="text-xs text-slate-400">Your campus copilot</p>
        </div>
      </div>

      <div className="px-4">
        <button
          onClick={onNewChat}
          className="group flex w-full items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:border-indigo-500/40 hover:bg-slate-900 hover:shadow-lg hover:shadow-indigo-500/10 active:scale-[0.98]"
        >
          <MessageSquarePlus className="h-4 w-4 text-indigo-400 transition-transform group-hover:scale-110" />
          New chat
        </button>
      </div>

      <nav className="mt-6 flex-1 space-y-1 px-3">
        <SectionLabel>Shortcuts</SectionLabel>
        <SidebarLink icon={MapPin} label="Find a room" />
        <SidebarLink icon={Calendar} label="My schedule" />
        <SidebarLink icon={BookOpen} label="School policy" />
        <SidebarLink icon={Sparkles} label="Suggestions" />
      </nav>

      <div className="border-t border-slate-800/80 p-4">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-slate-900/60">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-sm font-semibold text-slate-900 shadow shadow-emerald-500/30">
            SV
          </div>
          <div className="flex-1 text-sm">
            <p className="font-medium text-slate-100">Student</p>
            <p className="text-xs text-slate-400">Online</p>
          </div>
          <button className="text-slate-400 transition-colors hover:text-slate-100">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}

function SectionLabel({ children }) {
  return (
    <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
      {children}
    </p>
  )
}

function SidebarLink({ icon: Icon, label }) {
  return (
    <button className="group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 transition-colors hover:bg-slate-900/60 hover:text-slate-100">
      <Icon className="h-4 w-4 text-slate-500 transition-colors group-hover:text-indigo-400" />
      {label}
    </button>
  )
}
