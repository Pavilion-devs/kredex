import { Icon } from '@iconify/react'
import { NavLink } from 'react-router-dom'
import KredexMark from '../KredexMark'
import ThemeToggle from './ThemeToggle'
import { shop } from './data'

const navItems = [
  { label: 'Dashboard', icon: 'solar:widget-2-linear', to: '/dashboard', end: true },
  { label: 'Chat', icon: 'solar:chat-round-line-linear', to: '/dashboard/chat' },
  { label: 'Invoices', icon: 'solar:bill-list-linear', to: '/dashboard/invoices' },
  { label: 'Settings', icon: 'solar:settings-linear', to: '/dashboard/settings' },
]

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-[248px] shrink-0 flex-col rounded-3xl bg-white border border-zinc-200 p-5 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-2 px-2 py-3 group">
        <KredexMark className="h-8 w-8 transition-transform group-hover:scale-105" />
        <span className="font-medium text-base tracking-tight text-zinc-800 dark:text-zinc-100">Kredex</span>
      </NavLink>

      {/* Nav */}
      <nav className="mt-6 flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#EB4A26]/10 text-[#EB4A26]'
                  : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
              }`
            }
          >
            <Icon icon={item.icon} width="20" aria-hidden="true" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Theme toggle + shop identity */}
      <div className="mt-auto flex flex-col gap-2">
        <ThemeToggle />
        <div className="h-px bg-zinc-200 dark:bg-zinc-800" />
        <NavLink
          to="/dashboard/settings"
          className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#FFDAD1] text-sm font-semibold text-[#EB4A26] dark:bg-[#EB4A26]/15">
            {shop.initials}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">{shop.name}</span>
            <span className="block text-xs text-zinc-400 dark:text-zinc-500">{shop.location}</span>
          </span>
        </NavLink>
      </div>
    </aside>
  )
}
