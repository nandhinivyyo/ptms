import { useState } from "react";
import "./CreateClassroom.css";

function CreateClassroom() {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:8080/api/admin/classroom",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            department,
            year: Number(year),
          }),
        }
      );

      if (!response.ok) {
        setMessage("❌ Failed to create classroom");
        return;
      }

      setMessage("✅ Classroom created successfully");
      setName("");
      setDepartment("");
      setYear("");
    } catch {
      setMessage("❌ Server not reachable");
    }
  }

  return (
    <div className="create-classroom-page">
      <header className="app-header">
        <h1>Create Classroom</h1>
      </header>

      <main className="create-classroom-content">
        <form className="create-form" onSubmit={handleSubmit}>
          {message && <p className="form-message">{message}</p>}

          <div className="form-group">
            <label>Classroom Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Year</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Create Classroom
          </button>
        </form>
      </main>
    </div>
  );
}

export default CreateClassroom;
