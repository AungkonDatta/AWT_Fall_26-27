import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage(){
  return (
    <main>
      <h1>Offered Courses</h1>
      {initialCourses.map((c) => (
        <div className="card" key={c.code}>
          <h3>
            <Link className="link" href={`/registration/courses/${c.code.replace(" ", "-")}`}>{c.code}</Link>
            {" "}- {c.name}
          </h3>
          <p>{c.credits} credits</p>
          <p>Prerequisite: {c.prereq.length === 0 ? "None" : c.prereq.join(", ")}</p>
          <p>Seats: {c.enrolled} / {MAX_SEATS}</p>
          {c.enrolled >= MAX_SEATS ? <p className="full">FULL</p> : <p className="free">{MAX_SEATS - c.enrolled} seats left</p>}
        </div>
      ))}
    </main>
  );
}
