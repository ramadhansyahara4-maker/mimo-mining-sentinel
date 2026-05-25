"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiMessageSquare,
  FiCode,
  FiFileText,
  FiCpu,
  FiHome,
  FiZap,
} from "react-icons/fi";

const navItems = [
  { href: "/", label: "Home", icon: FiHome },
  { href: "/chat", label: "AI Chat", icon: FiMessageSquare },
  { href: "/review", label: "Code Review", icon: FiCode },
  { href: "/content", label: "Content Gen", icon: FiFileText },
  { href: "/generate", label: "Code Gen", icon: FiCpu },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-[var(--bg-secondary)] border-r border-[var(--border-color)] flex flex-col z-50">
      <div className="p-6 border-b border-[var(--border-color)]">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center">
            <FiZap className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[var(--text-primary)] leading-tight">
              MiMo AI
            </h1>
            <p className="text-xs text-[var(--text-secondary)]">
              Multi-Tool Assistant
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 no-underline ${
                isActive
                  ? "bg-gradient-to-r from-[#6c5ce7]/20 to-[#a29bfe]/10 text-[var(--accent-secondary)] border border-[var(--accent-primary)]/30"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              }`}
            >
              <item.icon className="text-lg" />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[var(--border-color)]">
        <div className="glass-card p-4 text-center">
          <p className="text-xs text-[var(--text-secondary)] mb-2">
            Powered by
          </p>
          <p className="text-sm font-semibold gradient-text">
            Xiaomi MiMo V2.5
          </p>
        </div>
      </div>
    </aside>
  );
}
