import { useNavigate } from "react-router-dom";
import "./StudentTestList.css";

function StudentTestList() {
  const navigate = useNavigate();

  return (
    <div className="student-test-list-page">
      <h2>Available Tests</h2>

      <div className="student-test-card">
        <h3>Java Placement Test</h3>
        <p>Duration: 60 minutes</p>
        <button onClick={() => navigate("/student/test/1")}>
          Start Test
        </button>
      </div>
    </div>
  );
}

export default StudentTestList;
