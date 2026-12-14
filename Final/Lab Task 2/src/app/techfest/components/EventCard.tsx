"use client";
import { useRouter } from "next/navigation";
import { events } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export type EventType = (typeof events)[number];

export default function EventCard({event}:{event: EventType}){
  const router = useRouter();
  const full = event.booked >= event.seats;

  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow transition-shadow duration-300 hover:shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <CategoryBadge category={event.category}/>
        <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">📅 {event.date}</span>
      </div>

      <h3 className="mb-1 text-xl font-extrabold text-slate-900">{event.title}</h3>
      <p className="mb-5 text-sm text-slate-500">📍 {event.venue}</p>

      <div className="mb-5">
        <SeatsBar booked={event.booked} seats={event.seats}/>
      </div>

      <button
        disabled={full}
        onClick={()=>router.push(`/techfest/register?event=${encodeURIComponent(event.title)}`)}
        className="mt-auto w-full rounded-lg bg-blue-600 px-4 py-2.5 font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
      >
        {full ? "Sold out" : "Book your seat"}
      </button>
    </div>
  );
}