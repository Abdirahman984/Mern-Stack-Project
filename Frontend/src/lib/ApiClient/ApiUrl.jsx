import axios from "axios";
import useAuthStore from "../Zustand/zustand";

const API_URL = "https://backend-projects-2-0b6c.onrender.com/Api"

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

export default api;