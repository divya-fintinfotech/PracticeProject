import axios from "axios";

const HARDCODED_TOKEN =
  "eyJhbGciOiJIUzUxMiJ9.eyJmaW5hbmNpYWxZZWFyIjp7ImVuZERhdGUiOiIyMDI2LTAzLTMxIiwic3RhcnREYXRlIjoiMjAyNS0wNC0wMSJ9LCJzdWIiOiJUU1QuRGl2eWEgIiwiY3JlYXRlZCI6MTc3MTkwNzMxMDgzOCwiY2xpZW50Q29kZSI6IkNMVDAwMSIsImV4cCI6MTc3MjUxMjExMH0.TNFN0BtC9VBb1-NRjmNuXfYLvEd9sdZynXGCKF_pQF-Smvole9wP2EKMWSXax7BSVtrko4cFYLc8qCyMbJHP1w";

const api = axios.create({
  baseURL: "https://vikrantpatiloffice.in:8443/transportmgmtdev",
});

// 🔥 Always attach hardcoded token
api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${HARDCODED_TOKEN}`;
  return config;
});

export default api;