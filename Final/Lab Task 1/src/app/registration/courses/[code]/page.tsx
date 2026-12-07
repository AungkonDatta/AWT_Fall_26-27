import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({params}:{params: Promise<{code: string}>}){
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <main>
      <h1>{course.code}</h1>

      <div className="card">
        <h3>{course.name}</h3>
        <p>{course.credits} credits</p>
        <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
        <p>Seats: {course.enrolled} / {MAX_SEATS}</p>
        {course.enrolled >= MAX_SEATS ? <p className="full">FULL</p> : <p className="free">{MAX_SEATS - course.enrolled} seats left</p>}
        {missing ? <p className="error">Not eligible: missing {missing}</p> : <p className="success">Eligible</p>}
      </div>

      <Link className="btn" href="/registration/courses">Back to Courses</Link>
    </main>
  );
}
