"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  GraduationCap,
  FileText,
  Award,
  Briefcase,
  Star,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

const routes = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Colleges", href: "/colleges", icon: GraduationCap },
  { label: "Exams", href: "/exams", icon: FileText },
  { label: "Scholarships", href: "/scholarships", icon: Award },
  { label: "Jobs & Internships", href: "/jobs", icon: Briefcase },
  { label: "Reviews", href: "/reviews", icon: Star },
  { label: "Contact Management", href: "/contacts", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64  border-white/10 flex flex-col">
      <div className="h-16 flex items-center px-6 text-white text-lg font-semibold">
        clarix
      </div>

      <nav className="flex-1 px-3 space-y-2 text-sm">
        {routes.map((item) => {
          const active = pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition
              ${
                active
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-3 py-4 space-y-2 border-t border-white/10">
        <Link
          href="/settings"
          className="flex items-center gap-2 px-3 py-2 rounded-md text-white/70 hover:bg-white/10 hover:text-white transition"
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>

        <button className="flex items-center gap-2 px-3 py-2 rounded-md text-red-400 hover:bg-red-400/10 transition">
          <LogOut className="w-4 h-4" />
          Log Out
        </button>
      </div>
    </aside>
  );
}
