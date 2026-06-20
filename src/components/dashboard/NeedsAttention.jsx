import { useState } from 'react'
import { Icon } from '@iconify/react'
import { overdue } from './data'

function OverdueRow({ item }) {
  const [sent, setSent] = useState(false)
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-[#F3F4EF]/60 p-4 dark:border-zinc-800 dark:bg-zinc-800/40">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#EB4A26]/10 text-[11px] font-semibold text-[#EB4A26]">
          {item.initials}
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{item.name}</span>
          <span className="font-mono text-xs text-zinc-400">
            {item.amount} · {item.note}
          </span>
        </div>
      </div>
      {sent ? (
        <div className="flex items-center justify-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <Icon icon="solar:check-circle-bold" width="16" />
          Reminder sent
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSent(true)}
            className="flex-1 rounded-full bg-[#EB4A26] px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Send reminder
          </button>
          <button
            type="button"
            className="flex-1 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Snooze
          </button>
        </div>
      )}
    </div>
  )
}

export default function NeedsAttention() {
  return (
    <section className="flex flex-col rounded-3xl bg-white border border-zinc-200 p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Needs attention</h2>
        <span className="rounded-full bg-[#EB4A26]/10 px-2 py-0.5 text-[11px] font-semibold text-[#EB4A26]">
          {overdue.length}
        </span>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {overdue.map((item) => (
          <OverdueRow key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}
