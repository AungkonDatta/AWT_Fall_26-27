import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage(){
  const totalSeats = events.reduce((sum,e)=> sum + e.seats, 0);
  const totalBooked = events.reduce((sum,e)=> sum + e.booked, 0);

  const stats = [
    { label: "Total Events", value: events.length, icon: "🎯", border: "border-t-4 border-blue-500" },
    { label: "Total Seats", value: totalSeats, icon: "💺", border: "border-t-4 border-emerald-500" },
    { label: "Seats Left", value: totalSeats - totalBooked, icon: "🔥", border: "border-t-4 border-amber-500" },
  ];

  return (
    <div>
      <section className="relative overflow-hidden rounded-2xl bg-linear-to-r from-indigo-700 via-blue-600 to-cyan-500 p-8 text-white shadow-lg sm:p-10">
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10"/>
        <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/10"/>

        <div className="relative">
          <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">Jan 10 - 13 · AIUB Campus</span>
          <h1 className="mb-3 text-4xl font-extrabold md:text-5xl">AIUB Tech Fest 2026</h1>
          <p className="mb-6 max-w-xl text-base text-blue-50 sm:text-lg">
            Code, build and showcase. Join hackathons, hands-on workshops and project demos with students from every department.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/techfest/register" className="rounded-lg bg-amber-400 px-6 py-3 font-bold text-slate-900 transition-colors hover:bg-amber-300">
              Register now
            </Link>
            <Link href="/techfest/events" className="rounded-lg border-2 border-white px-6 py-3 font-bold text-white transition-colors hover:bg-white hover:text-indigo-700">
              Browse events
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-xl bg-white p-6 text-center shadow ${s.border}`}>
            <p className="text-3xl">{s.icon}</p>
            <p className="mt-1 text-4xl font-extrabold text-slate-900">{s.value}</p>
            <p className="mt-1 text-sm font-medium uppercase tracking-wide text-slate-500">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Featured Events</h2>
            <div className="mt-1 h-1 w-14 rounded-full bg-amber-400"/>
          </div>
          <Link href="/techfest/events" className="text-sm font-semibold text-blue-600 hover:underline">See all →</Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0,3).map((e) => <EventCard key={e.id} event={e}/>)}
        </div>
      </section>
    </div>
  );
}