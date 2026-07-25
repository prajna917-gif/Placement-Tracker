import { useState } from "react";
import api from "../api/axios";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    setError("");
    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await api.post("/resume/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1>Resume Scoring</h1>
      <p className="muted">Upload a PDF or TXT resume to get an instant score and feedback.</p>

      <form onSubmit={handleSubmit} className="upload-form">
        <input
          type="file"
          accept=".pdf,.txt"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit" disabled={!file || loading}>
          {loading ? "Analyzing..." : "Upload & Score"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="card result-card">
          <h3>Score: {result.resumeScore}/100</h3>
          <p>{result.resumeFeedback}</p>
          <p className="muted">Overall readiness updated to {result.readiness}%.</p>
        </div>
      )}
    </div>
  );
}
