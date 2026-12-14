"use client";
import { useState } from "react";
import { events, categories } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage(){
  const [selected,setSelected] = useState("All");

  const filtered = selected === "All" ? events : events.filter((e)=> e.category === selected);

  function countOf(c: string){
    return c === "All" ? events.length : events.filter((e)=> e.category === c).length;
  }

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">All Events</h1>
      <div className="mb-6 mt-1 h-1 w-14 rounded-full bg-amber-400"/>

      <div className="mb-3 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={()=>setSelected(c)}
            className={
              selected === c
                ? "rounded-full border-2 border-blue-600 bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow"
                : "rounded-full border-2 border-blue-600 bg-white px-5 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            }
          >
            {c} ({countOf(c)})
          </button>
        ))}
      </div>

      <p className="mb-6 text-sm text-slate-500">Showing {filtered.length} of {events.length} events</p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((e) => <EventCard key={e.id} event={e}/>)}
      </div>
    </div>
  );
}