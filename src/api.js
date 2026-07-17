export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8008";

export const getIarpiLoginUrl = () => `${API_BASE_URL}/auth/iarpi/redirect`;

export const fetchCurrentUser = async () => {
  const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  return data.user || null;
};

export const logout = async () => {
  await fetch(`${API_BASE_URL}/api/auth/logout`, {
    credentials: "include",
    headers: {
      Accept: "application/json",
    },
  });
};
