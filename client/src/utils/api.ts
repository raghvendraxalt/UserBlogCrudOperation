import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// SAVE token + attach to axios
export function setToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("token", token);
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
}

// LOAD token SAFELY on browser only
export function loadToken() {
  if (typeof window !== "undefined") {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      api.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
    }
  }
}
