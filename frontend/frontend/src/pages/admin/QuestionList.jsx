import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./QuestionList.css";

function QuestionList() {
  const { testId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const cleanTestId = String(testId).trim();

    fetch(`http://localhost:8080/api/admin/questions/test/${cleanTestId}`)
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(data => setQuestions(data))
      .catch(() => setError("Could not load questions"));
  }, [testId]);

  return (
    <div className="question-page">
      <header className="app-header">
        <h1>Questions</h1>
      </header>

      <main className="question-content">
        <h2 className="question-title">Test {testId}</h2>

        <button
          className="add-question-btn"
          onClick={() => navigate(`/admin/test/${testId}/create-question`)}
        >
          + Add Question
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {questions.length === 0 && !error && <p>No questions added yet</p>}

        <div className="question-list">
          {questions.map(q => (
            <div className="question-card" key={q.id}>
              <strong>{q.questionText}</strong>
              <p>A. {q.optionA}</p>
              <p>B. {q.optionB}</p>
              <p>C. {q.optionC}</p>
              <p>D. {q.optionD}</p>
              <p>✅ Correct: {q.correctOption}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default QuestionList;
