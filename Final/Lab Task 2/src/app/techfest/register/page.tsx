"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { events } from "../data";

const available = events.filter((e)=> e.booked < e.seats);

function RegisterForm(){
  const searchParams = useSearchParams();
  const preset = searchParams.get("event") ?? "";

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [studentId,setStudentId] = useState("");
  const [eventTitle,setEventTitle] = useState(available.some((e)=> e.title === preset) ? preset : "");
  const [errors,setErrors] = useState<Record<string, string>>({});
  const [success,setSuccess] = useState<{name: string; event: string} | null>(null);

  const chosen = available.find((e)=> e.title === eventTitle);

  function handleSubmit(e: React.FormEvent){
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (name.trim() === "") newErrors.name = "Name is required";
    if (email.trim() === "") newErrors.email = "Email is required";
    else if (!email.includes("@")) newErrors.email = "Enter a valid email";
    if (studentId.trim() === "") newErrors.studentId = "Student ID is required";
    if (eventTitle === "") newErrors.eventTitle = "Please select an event";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0){
      setSuccess(null);
      return;
    }

    setSuccess({name: name.trim(), event: eventTitle});
    setName("");
    setEmail("");
    setStudentId("");
    setEventTitle("");
  }

  const okInput = "w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500";
  const badInput = "w-full rounded-lg border border-red-500 bg-red-50 px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-2xl bg-white shadow-lg">
      <div className="bg-linear-to-r from-indigo-700 to-blue-600 px-6 py-5 text-white sm:px-8">
        <h1 className="text-2xl font-extrabold">Register for Tech Fest</h1>
        <p className="text-sm text-blue-100">Fill in your details to reserve a seat.</p>
      </div>

      <div className="p-6 sm:p-8">
        {success !== null && (
          <div className="mb-6 rounded-xl border border-green-300 bg-green-50 p-4 text-green-800">
            <p className="font-extrabold">✅ Registration successful!</p>
            <p className="mt-1 text-sm">Thank you, {success.name}. You are registered for <b>{success.event}</b>.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">Full Name</label>
            <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your full name"
              className={errors.name ? badInput : okInput}/>
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@student.aiub.edu"
              className={errors.email ? badInput : okInput}/>
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">Student ID</label>
            <input value={studentId} onChange={(e)=>setStudentId(e.target.value)} placeholder="23-50001-1"
              className={errors.studentId ? badInput : okInput}/>
            {errors.studentId && <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-700">Event</label>
            <select value={eventTitle} onChange={(e)=>setEventTitle(e.target.value)}
              className={errors.eventTitle ? badInput : okInput}>
              <option value="">Select an event</option>
              {available.map((e) => <option key={e.id} value={e.title}>{e.title}</option>)}
            </select>
            {errors.eventTitle && <p className="mt-1 text-sm text-red-600">{errors.eventTitle}</p>}
            {chosen && (
              <p className="mt-2 rounded-md bg-blue-50 px-3 py-2 text-sm text-blue-800">
                📅 {chosen.date} · 📍 {chosen.venue} · {chosen.seats - chosen.booked} seats left
              </p>
            )}
          </div>

          <button type="submit" className="w-full rounded-lg bg-blue-600 px-4 py-3 font-bold text-white transition-colors hover:bg-blue-700">
            Confirm Registration
          </button>
        </form>
      </div>
    </div>
  );
}

export default function RegisterPage(){
  return (
    <Suspense fallback={null}>
      <RegisterForm/>
    </Suspense>
  );
}