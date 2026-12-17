import axios from "axios";
import useAuthStore from "../AuthStore/authStore";

const API_URL = "https://mern-stack-project-rriz.onrender.com";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})


// Interceptor to add the Authorization header

api.interceptors.request.use((config) => {

    const token = useAuthStore.getState().token;

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
})

// Request or response interceptor to add the token

export default api