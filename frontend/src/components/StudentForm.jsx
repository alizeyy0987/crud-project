import { useState } from "react";

function StudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    
    if (!name || !age || !course) {
      alert("Please fill all fields!");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      age,
      course
    };

    addStudent(newStudent);

    setName("");
    setAge("");
    setCourse("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
      <input placeholder="Age" value={age} onChange={(e)=>setAge(e.target.value)} />
      <input placeholder="Course" value={course} onChange={(e)=>setCourse(e.target.value)} />
      <button className="add-btn">Add Student</button>
    </form>
  );
}

export default StudentForm;