import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/colleges", label: "Colleges" },
  { href: "/courses", label: "Courses" },
  { href: "/exams", label: "Exams" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/jobs-internships", label: "Jobs & Internships" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/community", label: "Community" },
  { href: "/login", label: "Login" },
];

export default function Nav() {
  return (
    <header className="border-b border-white/10 bg-gradient-to-r from-[#0e1a55] via-[#11307c] to-[#0e1a55] text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight">
          clarix
        </Link>
        <nav className="flex flex-wrap items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-blue-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
