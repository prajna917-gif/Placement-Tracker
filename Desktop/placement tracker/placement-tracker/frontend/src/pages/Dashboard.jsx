import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import ReadinessMeter from "../components/ReadinessMeter";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/user/me").then((res) => setUser(res.data.user)).finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="center">Loading...</p>;
  if (!user) return <p className="center">Could not load your data.</p>;

  return (
    <div className="page">
      <h1>Welcome, {user.name}</h1>

      <div className="dashboard-grid">
        <ReadinessMeter value={user.readiness} />

        <div className="card">
          <h3>Resume</h3>
          {user.resumeScore != null ? (
            <>
              <p>Score: <strong>{user.resumeScore}/100</strong></p>
              <p className="muted">{user.resumeFeedback}</p>
            </>
          ) : (
            <p className="muted">No resume uploaded yet.</p>
          )}
          <Link className="btn-link" to="/resume">Upload / Rescore Resume</Link>
        </div>

        <div className="card">
          <h3>Mock Interview</h3>
          {user.interviewScore != null ? (
            <p>Score: <strong>{user.interviewScore}/100</strong></p>
          ) : (
            <p className="muted">No mock interview attempted yet.</p>
          )}
          <Link className="btn-link" to="/interview">Practice Mock Interview</Link>
        </div>
      </div>
    </div>
  );
}
