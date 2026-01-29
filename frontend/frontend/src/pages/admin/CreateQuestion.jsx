import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./CreateQuestion.css";

function CreateQuestion() {
  const { testId } = useParams();
  const navigate = useNavigate();

  const [questionText, setQuestionText] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctOption, setCorrectOption] = useState("A");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!questionText || !optionA || !optionB || !optionC || !optionD) {
      setError("All fields are required");
      return;
    }

    fetch("http://localhost:8080/api/admin/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionText,
        optionA,
        optionB,
        optionC,
        optionD,
        correctOption,
        testId: Number(testId),
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error();
        navigate(`/admin/test/${testId}/questions`);
      })
      .catch(() => setError("Could not save question"));
  };

  return (
    <div className="create-question-page">
      <header className="app-header">
        <h1>Add Question</h1>
      </header>

      <main className="create-question-content">
        <div className="create-question-form">
          {error && <p style={{ color: "red" }}>{error}</p>}

          <input placeholder="Question" value={questionText} onChange={e => setQuestionText(e.target.value)} />
          <input placeholder="Option A" value={optionA} onChange={e => setOptionA(e.target.value)} />
          <input placeholder="Option B" value={optionB} onChange={e => setOptionB(e.target.value)} />
          <input placeholder="Option C" value={optionC} onChange={e => setOptionC(e.target.value)} />
          <input placeholder="Option D" value={optionD} onChange={e => setOptionD(e.target.value)} />

          <select value={correctOption} onChange={e => setCorrectOption(e.target.value)}>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>

          <div className="form-actions">
            <button className="save-btn" onClick={handleSubmit}>Save</button>
            <button className="cancel-btn" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CreateQuestion;
