import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchCurrentUser } from "./api";

export const Callback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState(null);

  useEffect(() => {
    const finishLogin = async () => {
      const oauthError = searchParams.get("error");

      if (oauthError) {
        setError(oauthError);
        return;
      }

      const user = await fetchCurrentUser();

      if (!user) {
        setError("Laravel session was not found after Iarpi login.");
        return;
      }

      navigate("/dashboard", { replace: true });
    };

    finishLogin();
  }, [searchParams, navigate]);

  if (error) {
    return (
      <div className="container">
        <div className="card error">
          <h2>Login Failed</h2>
          <p>{error}</p>
          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Processing Login...</h2>
        <p>Checking Laravel session...</p>
      </div>
    </div>
  );
};
