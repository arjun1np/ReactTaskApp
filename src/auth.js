// src/auth.js
export const auth = {
  isLoggedIn: () => !!localStorage.getItem("token"),
  login: (token) => localStorage.setItem("token", token),
  logout: () => localStorage.removeItem("token"),
};
