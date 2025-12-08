import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-r from-[#0e1a55] via-[#11307c] to-[#0e1a55] text-white mt-auto">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="text-xl font-semibold tracking-tight block mb-4">
              clarix
            </Link>
            <p className="text-sm text-white/70">
              Your trusted partner in education and career guidance.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/colleges" className="text-white/70 hover:text-white transition-colors">
                  Colleges
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-white/70 hover:text-white transition-colors">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/exams" className="text-white/70 hover:text-white transition-colors">
                  Exams
                </Link>
              </li>
              <li>
                <Link href="/scholarships" className="text-white/70 hover:text-white transition-colors">
                  Scholarships
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-white/70 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/70 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-white/70 hover:text-white transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link href="/jobs-internships" className="text-white/70 hover:text-white transition-colors">
                  Jobs & Internships
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Account</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/login" className="text-white/70 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Clarix Education. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
