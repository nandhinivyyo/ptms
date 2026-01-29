import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./TestList.css";

function TestList() {
  const { classroomId } = useParams();
  const navigate = useNavigate();
  const [tests, setTests] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/admin/tests/classroom/${classroomId}`)
      .then(res => res.json())
      .then(setTests);
  }, [classroomId]);

  return (
    <div className="test-page">
      <h2>Tests</h2>

      <button
        className="primary-btn"
        onClick={() => navigate(`/admin/classroom/${classroomId}/create-test`)}
      >
        Create Test
      </button>

      <div className="test-grid">
        {tests.map(t => (
          <div className="test-card" key={t.id}>
            <h3>{t.title}</h3>
            <p>Duration: {t.duration} mins</p>
            <p>Start: {t.startTime}</p>
            <p>End: {t.endTime}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TestList;
