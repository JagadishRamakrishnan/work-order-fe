import { useState } from "react";
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  X,
} from "lucide-react";

interface HeaderProps {
  title: string;
  onMenuClick?: () => void;
  mobileMenuOpen?: boolean;
}

export function Header({
  title,
  onMenuClick,
  mobileMenuOpen,
}: HeaderProps) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-[76px] flex-shrink-0 items-center gap-4 border-b border-ink-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-xl p-2 text-ink-700 hover:bg-surface-muted md:hidden"
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Menu className="h-5 w-5" />
        )}
      </button>

      <div className="hidden min-w-0 flex-1 md:block">
        <h1 className="text-xl font-bold text-ink-900">
          {title}
        </h1>
      </div>

      <div className="hidden min-w-0 flex-1 lg:block">
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />

          <input
            placeholder="Search customers, work orders, invoices..."
            className="h-11 w-full rounded-xl border border-ink-200 bg-surface-muted pl-11 pr-4 text-sm text-ink-900 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          className="relative rounded-xl p-2.5 text-ink-700 hover:bg-surface-muted"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />

          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
            3
          </span>
        </button>

        <div className="relative">
          <button
            onClick={() => setProfileOpen((value) => !value)}
            className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-surface-muted"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-600 text-base font-semibold text-white">
              A
            </span>

            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold text-ink-900">
                Admin
              </span>

              <span className="block text-xs text-ink-500">
                Administrator
              </span>
            </span>

            <ChevronDown className="hidden h-4 w-4 text-ink-500 sm:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-40 rounded-xl border border-ink-200 bg-white p-1.5 shadow-lg">
              <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-ink-700 hover:bg-surface-muted">
                Profile
              </button>

              <button className="w-full rounded-lg px-3 py-2 text-left text-sm text-ink-700 hover:bg-surface-muted">
                Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}