export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const login = () => {
  localStorage.setItem("token", "dummy-token");
};

export const logout = () => {
  localStorage.removeItem("token");
};
