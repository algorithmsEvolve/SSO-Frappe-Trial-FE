export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8008";
export const AUTH_TOKEN_KEY = "sso_auth_token";

export const getIarpiLoginUrl = () => `${API_BASE_URL}/auth/iarpi/redirect`;

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  }
};

export const getAuthToken = () => localStorage.getItem(AUTH_TOKEN_KEY);

export const clearAuthToken = () => localStorage.removeItem(AUTH_TOKEN_KEY);

export const fetchCurrentUser = async () => {
  const token = getAuthToken();
  const headers = { Accept: "application/json" };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
    headers,
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  return data.user || null;
};

export const logout = async () => {
  clearAuthToken();
  window.location.href = "/";
};
