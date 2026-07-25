import { useEffect, useState } from "react";
import api from "../api/axios";

export default function MockInterview() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/interview/questions").then((res) => setQuestions(res.data.questions));
  }, []);

  const handleChange = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResults(null);

    const payload = {
      answers: questions.map((q) => ({
        questionId: q.id,
        answerText: answers[q.id] || "",
      })),
    };

    try {
      const res = await api.post("/interview/submit", payload);
      setResults(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Mock Interview Practice</h1>
      <p className="muted">Answer each question in your own words, then submit for feedback.</p>

      <form onSubmit={handleSubmit}>
        {questions.map((q) => (
          <div className="card question-block" key={q.id}>
            <p className="question-text">{q.text}</p>
            <textarea
              rows={4}
              placeholder="Type your answer here..."
              value={answers[q.id] || ""}
              onChange={(e) => handleChange(q.id, e.target.value)}
            />
          </div>
        ))}
        <button type="submit" disabled={loading || questions.length === 0}>
          {loading ? "Scoring..." : "Submit Interview"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {results && (
        <div className="card result-card">
          <h3>Overall Interview Score: {results.interviewScore}/100</h3>
          {results.results.map((r) => (
            <div key={r.questionId} className="result-item">
              <strong>{r.questionId}:</strong> {r.score}/100 — <span className="muted">{r.feedback}</span>
            </div>
          ))}
          <p className="muted">Overall readiness updated to {results.readiness}%.</p>
        </div>
      )}
    </div>
  );
}
