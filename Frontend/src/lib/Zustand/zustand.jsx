import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            isAuthenticated: false,

            // Set user data and token after successful login
            setAuth: (userData, token) =>
                set({ user: userData, token, isAuthenticated: true }),

            // Clear auth data on logout
            clearAuth: () =>
                set({ user: null, token: null, isAuthenticated: false }),

            // Get token
            getToken: () => get().token,
        }),
        {
            name: "Auth_storage",
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);

export default useAuthStore;
