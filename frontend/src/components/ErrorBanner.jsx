import { AlertCircle, X } from 'lucide-react'

export default function ErrorBanner({ message, onClose }) {
  return (
    <div className="relative z-10 mx-4 mt-4 flex animate-fade-in items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 backdrop-blur-sm sm:mx-6">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
      <p className="flex-1">{message}</p>
      <button
        onClick={onClose}
        className="text-rose-300 transition-colors hover:text-rose-100"
        aria-label="Dismiss error"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
