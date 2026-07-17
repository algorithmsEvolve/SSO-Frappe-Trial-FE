import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCurrentUser, getIarpiLoginUrl, logout } from "./api";

export const LoginButton = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const currentUser = await fetchCurrentUser();
      setUser(currentUser);
      setLoading(false);
    };

    loadUser();
  }, []);

  const handleLogin = () => {
    window.location.href = getIarpiLoginUrl();
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <p>Checking session...</p>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="container">
        <div className="card">
          <h2>Welcome!</h2>
          <p>
            Logged in as: <strong>{user.name || user.email}</strong>
          </p>
          <p>
            Signup source: <strong>{user.signup_source}</strong>
          </p>
          <div className="actions">
            <button className="btn btn-primary" onClick={() => navigate("/dashboard")}>
              Go to Dashboard
            </button>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h2>SSO with Visions Temporary</h2>
        <p>Login using your Visions Temporary account via Laravel backend</p>
        <button className="btn btn-primary" onClick={handleLogin}>
          Login with Visions Temporary
        </button>
      </div>
    </div>
  );
};
