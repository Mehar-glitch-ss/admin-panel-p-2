// src/api/endpoints.js
export const ENDPOINTS = {
  authLogin: "/auth/login",
  users: "/users",
  companies: "/companies",
  enrichCsv: "/enrich/csv",
  enrichApi: "/enrich/api",
  analytics: "/analytics/summary",
  
  // 👇 new WebSocket endpoint
  wsCredits: "ws://localhost:8000/ws/credits",
};
