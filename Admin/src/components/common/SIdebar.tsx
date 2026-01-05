"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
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
  ChevronLeft,
  ChevronRight,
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
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <aside
      className={`relative border-white/10 flex flex-col transition-all duration-300 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      <div
        className={`h-16 flex items-center text-white text-lg font-semibold transition-all ${
          isCollapsed ? "justify-center px-0" : "px-6"
        }`}
      >
        {!isCollapsed && "clarix"}
      </div>

      <nav className="flex-1 space-y-2 text-sm">
        <div className={isCollapsed ? "px-2" : "px-3"}>
          {routes.map((item) => {
            const active = pathname?.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 py-2 rounded-md transition ${
                  isCollapsed ? "justify-center px-0" : "px-3"
                } ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {!isCollapsed && (
                  <span className="whitespace-nowrap">{item.label}</span>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div
        className={`space-y-2 border-t border-white/10 ${
          isCollapsed ? "px-2 py-4" : "px-3 py-4"
        }`}
      >
        <Link
          href="/settings"
          className={`flex items-center gap-2 py-2 rounded-md text-white/70 hover:bg-white/10 hover:text-white transition ${
            isCollapsed ? "justify-center px-0" : "px-3"
          }`}
          title={isCollapsed ? "Settings" : undefined}
        >
          <Settings className="w-4 h-4 flex-shrink-0" />
          {!isCollapsed && <span>Settings</span>}
        </Link>

        <button
          className={`flex items-center gap-2 py-2 rounded-md text-red-400 hover:bg-red-400/10 transition w-full ${
            isCollapsed ? "justify-center px-0" : "px-3"
          }`}
          title={isCollapsed ? "Log Out" : undefined}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!isCollapsed && <span>Log Out</span>}
        </button>
      </div>

      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-1/2 -translate-y-1/2 bg-white border-2 border-black/10 rounded-md p-1 hover:bg-white/90 transition z-10"
        aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4 text-black" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-black" />
        )}
      </button>
    </aside>
  );
}
