// src/routes/AppRoutes.jsx
import { Routes, Route } from "react-router-dom";
import LoginPage from "../features/auth/LoginPage";
import ProtectedRoute from "../features/auth/ProtectedRoute";
import Dashboard from "../pages/Dashboard";
import UsersList from "../features/users/UsersList";
import CsvEnrichment from "../features/enrichments/CsvEnrichment";
import ApiEnrichment from "../features/enrichments/ApiEnrichment";

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      }
    />
    <Route
      path="/users"
      element={
        <ProtectedRoute>
          <UsersList />
        </ProtectedRoute>
      }
    />
    <Route
      path="/enrichments"
      element={
        <ProtectedRoute>
          <CsvEnrichment />
          <ApiEnrichment />
        </ProtectedRoute>
      }
    />
    {/* TODO: add NotFound */}
  </Routes>
);

export default AppRoutes;
