
import API from "./api";

const authService = {
  login: async (credentials) => {
    const response = await API.post("/auth/login", credentials);

    const { token, user } = response.data;

    if (!token || !user || !user.role) {
      throw new Error("Invalid login response from server");
    }

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return user;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser: () => {
    try {
      const user = localStorage.getItem("user");
      return user ? JSON.parse(user) : null;
    } catch {
      return null;
    }
  },

  getToken: () => localStorage.getItem("token"),

  isAuthenticated: () => {
    return Boolean(
      localStorage.getItem("token") &&
      authService.getCurrentUser()
    );
  }
};

export default authService;
