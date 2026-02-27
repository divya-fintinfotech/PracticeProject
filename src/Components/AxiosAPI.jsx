import axios from "axios";

const HARDCODED_TOKEN =
  "eyJhbGciOiJIUzUxMiJ9.eyJmaW5hbmNpYWxZZWFyIjp7ImVuZERhdGUiOiIyMDI2LTAzLTMxIiwic3RhcnREYXRlIjoiMjAyNS0wNC0wMSJ9LCJzdWIiOiJUU1QuRGl2eWEgIiwiY3JlYXRlZCI6MTc3MjE2NTg4NDk0MiwiY2xpZW50Q29kZSI6IkNMVDAwMSIsImV4cCI6MTc3Mjc3MDY4NH0.MDdxaRuNSbCkRl2MGZ_meRDRqnE2J8kQI6e-jgmDLIolQ0Sk9A6E7lNFaHPCn9EzPNRzHgE2nMg0IPk7EMax5Q";

const api = axios.create({
  baseURL: "https://vikrantpatiloffice.in:8443/transportmgmtdev",
});

// 🔥 Always attach hardcoded token
api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${HARDCODED_TOKEN}`;
  return config;
});

export default api;