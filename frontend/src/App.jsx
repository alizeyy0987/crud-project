// import { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [students, setStudents] = useState([]);
//   const [form, setForm] = useState({
//     name: "",
//     age: "",
//     course: ""
//   });

//   const API = "http://localhost:3000/students";

//   const getStudents = async () => {
//     const res = await fetch(API);
//     const data = await res.json();
//     setStudents(data);
//   };

//   useEffect(() => {
//     getStudents();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     await fetch(API, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form)
//     });

//     setForm({ name: "", age: "", course: "" });
//     getStudents();
//   };

//   const deleteStudent = async (id) => {
//     await fetch(`${API}/${id}`, { method: "DELETE" });
//     getStudents();
//   };

//   return (
//     <div className="container">
//       <h1>Student Manager</h1>

//       <form onSubmit={handleSubmit} className="form">
//         <input
//           placeholder="Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />
//         <input
//           placeholder="Age"
//           value={form.age}
//           onChange={(e) => setForm({ ...form, age: e.target.value })}
//         />
//         <input
//           placeholder="Course"
//           value={form.course}
//           onChange={(e) => setForm({ ...form, course: e.target.value })}
//         />
//         <button>Add</button>
//       </form>

//       <div className="list">
//         {students.map((s) => (
//           <div key={s.id} className="card">
//             <p>{s.name}</p>
//             <p>{s.age}</p>
//             <p>{s.course}</p>
//             <button onClick={() => deleteStudent(s.id)}>Delete</button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    course: ""
  });

  const [editId, setEditId] = useState(null); // 👈 edit state

  const API = "http://localhost:3000/students";

  const getStudents = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE (PUT)
      await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      setEditId(null);
    } else {
      // CREATE (POST)
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
    }

    setForm({ name: "", age: "", course: "" });
    getStudents();
  };

  const deleteStudent = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" }); // 👈 FIXED
    getStudents();
  };

  const editStudent = (student) => {
    setForm({
      name: student.name,
      age: student.age,
      course: student.course
    });
    setEditId(student.id);
  };

  return (
    <div className="container">
      <h1>Student Manager</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <input
          placeholder="Course"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
        />
        <button>{editId ? "Update" : "Add"}</button>
      </form>

      <div className="list">
        {students.map((s) => (
          <div key={s.id} className="card">
            <p>{s.name}</p>
            <p>{s.age}</p>
            <p>{s.course}</p>

            <button onClick={() => editStudent(s)}>Edit</button>
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;