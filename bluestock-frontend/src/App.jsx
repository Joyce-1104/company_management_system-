import { Routes, Route, Navigate } from "react-router-dom";

// Auth Pages
import LoginPage from "./pages/Auth/LoginPage";
import SignupPage from "./pages/Auth/SignupPage";
// Dashboard
import DashboardPage from "./pages/Dashboard/DashboardPage";

// Company Pages
import CompanyCreate from "./pages/Company/CompanyCreate";
import CompanyProfile from "./pages/Company/CompanyProfile";
import CompanyUpdate from "./pages/Company/CompanyUpdate";

import ProtectedRoute from "./routes/ProtectedRoute.jsx";

// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/company/create"
          element={
            <ProtectedRoute>
              <CompanyCreate />
            </ProtectedRoute>
          }
        />

        <Route
          path="/company/profile"
          element={
            <ProtectedRoute>
              <CompanyProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/company/update"
          element={
            <ProtectedRoute>
              <CompanyUpdate />
            </ProtectedRoute>
          }
        />

        {/* Catch-all → Go to Login */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>

      {/* Toasts */}
      <ToastContainer theme="colored" position="top-right" />
    </>
  );
}

export default App;
