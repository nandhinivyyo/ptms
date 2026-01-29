import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./TestList.css";

function TestList() {
  const { classroomId } = useParams();
  const navigate = useNavigate();

  const [tests, setTests] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/admin/tests/classroom/${classroomId}`)
      .then((res) => res.json())
      .then((data) => setTests(data));
  }, [classroomId]);

  return (
    <div className="test-page">
      <header className="app-header">
        <h1>PTMS Admin</h1>
      </header>

      <main className="test-content">
        {/* Title */}
        <div className="test-title-section">
          <h2>Tests – Classroom {classroomId}</h2>

          <button
            className="btn-primary create-test-btn"
            onClick={() =>
              navigate(`/admin/classroom/${classroomId}/create-test`)
            }
          >
            + Create Test
          </button>
        </div>

        {tests.length === 0 && (
          <p className="empty-msg">No tests found for this classroom</p>
        )}

        <div className="test-grid">
          {tests.map((t) => (
            <div className="test-card" key={t.id}>
              <h3>{t.title}</h3>

              <div className="test-actions">
                <button
                  onClick={() => navigate(`/admin/test/${t.id}/questions`)}
                >
                  View Questions
                </button>

                <button
                  className="secondary"
                  onClick={() => navigate(`/admin/leaderboard/test/${t.id}`)}
                >
                  Leaderboard
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default TestList;
