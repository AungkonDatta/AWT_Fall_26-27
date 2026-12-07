"use client";
import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, Course } from "../data";

// Component + Props

function CourseCard({course,onTake}:{course: Course; onTake: (code: string)=>void}){
  return (
    <div className="card">
      <h3>{course.code} - {course.name}</h3>
      <p>{course.credits} credits</p>
      <p>Prerequisite: {course.prereq.length === 0 ? "None" : course.prereq.join(", ")}</p>
      <p>Seats: {course.enrolled} / {MAX_SEATS}</p>
      {course.enrolled >= MAX_SEATS ? <p className="full">FULL</p> : <p className="free">{MAX_SEATS - course.enrolled} seats left</p>}
      <button onClick={()=>onTake(course.code)}>Take</button>
    </div>
  );
}

function RegisteredList({registered,total,onDrop}:{registered: Course[]; total: number; onDrop: (code: string)=>void}){
  return (
    <div>
      <h2>Registered Courses</h2>
      {registered.length === 0 && <p>No courses registered yet.</p>}
      {registered.map((c) => (
        <div className="card" key={c.code}>
          <p>{c.code} - {c.name} ({c.credits} cr)</p>
          <button onClick={()=>onDrop(c.code)}>Drop</button>
        </div>
      ))}
      <h3>Total credits: {total} / {MAX_CREDITS}</h3>
    </div>
  );
}

function MessageBox({message}:{message: {text: string; type: string} | null}){
  if (message === null) return null;
  return <p className={message.type === "success" ? "msg success" : "msg error"}>{message.text}</p>;
}

// State + Event

export default function RegisterPage(){
  const [courses,setCourses] = useState<Course[]>(initialCourses);
  const [registered,setRegistered] = useState<Course[]>([]);
  const [message,setMessage] = useState<{text: string; type: string} | null>(null);

  const totalCredits = registered.reduce((sum,c)=> sum + c.credits, 0);

  function takeCourse(code: string){
    const course = courses.find((c)=> c.code === code);
    if (!course) return;

    // Rule 1: duplicate
    if (registered.some((r)=> r.code === code)){
      setMessage({text:`You have already taken ${course.code}.`, type:"error"});
      return;
    }

    // Rule 2: prerequisite (only completed courses count)
    const missing = course.prereq.find((p)=> !student.completed.includes(p));
    if (missing){
      setMessage({text:`Cannot take ${course.code}. Prerequisite not completed: ${missing}.`, type:"error"});
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS){
      setMessage({text:`${course.code} is FULL (${course.enrolled}/${MAX_SEATS}).`, type:"error"});
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS){
      setMessage({text:`Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`, type:"error"});
      return;
    }

    // All rules passed
    setRegistered([...registered, course]);
    setCourses(courses.map((c)=> c.code === code ? {...c,enrolled:c.enrolled+1} : c));
    setMessage({text:`${course.code} registered successfully.`, type:"success"});
  }

  function dropCourse(code: string){
    setRegistered(registered.filter((r)=> r.code !== code));
    setCourses(courses.map((c)=> c.code === code ? {...c,enrolled:c.enrolled-1} : c));
    setMessage({text:`${code} dropped.`, type:"success"});
  }

  return (
    <main>
      <h1>Course Registration</h1>
      <MessageBox message={message}/>
      <RegisteredList registered={registered} total={totalCredits} onDrop={dropCourse}/>
      <h2>Offered Courses</h2>
      {courses.map((c) => <CourseCard key={c.code} course={c} onTake={takeCourse}/>)}
    </main>
  );
}
