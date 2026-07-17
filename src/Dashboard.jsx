import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL, fetchCurrentUser, logout } from "./api";

export const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      const currentUser = await fetchCurrentUser();

      if (!currentUser) {
        navigate("/");
        return;
      }

      setUser(currentUser);
      setLoading(false);
    };

    loadUser();
  }, [navigate]);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Dashboard</h2>
        <div className="user-info">
          <p>
            <strong>Name:</strong> {user.name || "-"}
          </p>
          <p>
            <strong>Email:</strong> {user.email || "-"}
          </p>
          <p>
            <strong>Signup Source:</strong> {user.signup_source || "-"}
          </p>
          <p>
            <strong>Avatar:</strong> {user.avatar_url || "-"}
          </p>
        </div>

        <div className="response-box">
          <h3>Session Source</h3>
          <pre>{JSON.stringify({ apiBaseUrl: API_BASE_URL, user }, null, 2)}</pre>
        </div>

        {error && (
          <div className="error-box">
            <strong>Error:</strong> {error}
          </div>
        )}

        <div className="actions">
          <button className="btn btn-secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
