import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage(){
  return (
    <main>
      <h1>Welcome, {student.name}</h1>

      <div className="card">
        <p>Name: {student.name}</p>
        <p>ID: {student.id}</p>
        <p>Completed: {student.completed.join(", ")}</p>
      </div>

      <h2>Registration Rules</h2>
      <ol>
        <li>No duplicate: you cannot take a course you already registered.</li>
        <li>Prerequisite: every prerequisite must be in your completed courses.</li>
        <li>Seat limit: the course must have fewer than {MAX_SEATS} students.</li>
        <li>Credit limit: total credits must be {MAX_CREDITS} or less.</li>
      </ol>

      <Link href="/registration/register" className="btn">Start Registration</Link>
    </main>
  );
}
