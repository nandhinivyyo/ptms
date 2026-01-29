import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CreateTest.css";

function CreateTest() {
  const { classroomId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const response = await fetch("http://localhost:8080/api/admin/tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        duration: Number(duration),
        classroomId: Number(classroomId),
        startTime,
        endTime,
      }),
    });

    if (response.ok) {
      setMessage("✅ Test created successfully");
      setTimeout(() => {
        navigate(`/admin/classroom/${classroomId}/tests`);
      }, 1000);
    } else {
      setMessage("❌ Failed to create test");
    }
  }

  return (
    <div className="create-test-page">
      <header className="app-header">
        <h1>Create Test</h1>
      </header>

      <main className="create-test-content">
        <form className="create-test-form" onSubmit={handleSubmit}>
          {message && <p className="form-message">{message}</p>}

          <div className="form-group">
            <label>Test Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Duration (minutes)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Start Time</label>
            <input
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>End Time</label>
            <input
              type="datetime-local"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Create Test
          </button>
        </form>
      </main>
    </div>
  );
}

export default CreateTest;
