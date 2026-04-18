function StudentList({ students, deleteStudent, editStudent }) {
  return (
    <div className="card">
      {students.map((s) => (
        <div key={s.id}>
          <h3>{s.name}</h3>
          <p>Age: {s.age}</p>
          <p>Course: {s.course}</p>
        <div className="actions">
          <button onClick={() => deleteStudent(s.id)} className="delete-btn">Delete</button>

          <button onClick={() => editStudent(s.id)} className="edit-btn">Edit</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StudentList;