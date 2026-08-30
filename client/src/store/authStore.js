import { create } from "zustand";
import axiosInstance from "@/api/axiosInstance";
import { jwtDecode } from "jwt-decode";

export const useAuthStore = create((set) => ({
  user: null,
  loading: true,

  setUser: (user) => set({ user }),

  logout: () => {
    localStorage.removeItem("token");
    set({ user: null });
  },

  initAuth: () => {
    const token = localStorage.getItem("token");
    if (!token) {
      set({ loading: false });
      return;
    }

    try {
      const decoded = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      if (decoded.exp < currentTime) {
        localStorage.removeItem("token");
        set({ user: null, loading: false });
        return;
      }
    } catch (err) {
      localStorage.removeItem("token");
      set({ user: null, loading: false });
      return;
    }

    // Token valid, fetch user
    axiosInstance
      .get("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        set({ user: res.data.data, loading: false });
      })
      .catch((err) => {
        if (err.response && err.response.status === 401) {
          localStorage.removeItem("token");
          set({ user: null, loading: false });
        } else {
          console.error("Failed to fetch user:", err);
          set({ loading: false });
        }
      });
  },
}));
