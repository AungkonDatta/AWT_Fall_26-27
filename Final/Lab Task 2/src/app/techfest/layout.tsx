import Link from "next/link";

export default function TechFestLayout({children}:{children: React.ReactNode}){
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <nav className="flex items-center justify-between bg-slate-900 px-4 py-4 text-white shadow-lg sm:px-6">
        <Link href="/techfest" className="flex items-center gap-2 hover:opacity-90">
          <span className="rounded-md bg-amber-400 px-2 py-1 text-sm font-extrabold text-slate-900">TF</span>
          <span className="text-lg font-bold sm:text-xl">Tech Fest 2026</span>
        </Link>
        <div className="flex gap-4 text-sm font-medium sm:gap-8 sm:text-base">
          <Link href="/techfest" className="border-b-2 border-transparent pb-1 hover:border-amber-400 hover:text-amber-400">Home</Link>
          <Link href="/techfest/events" className="border-b-2 border-transparent pb-1 hover:border-amber-400 hover:text-amber-400">Events</Link>
          <Link href="/techfest/register" className="border-b-2 border-transparent pb-1 hover:border-amber-400 hover:text-amber-400">Register</Link>
        </div>
      </nav>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">{children}</main>

      <footer className="bg-slate-900 py-4 text-center text-xs text-slate-400 sm:text-sm">
        AIUB Tech Fest 2026 · Faculty of Science &amp; Technology
      </footer>
    </div>
  );
}