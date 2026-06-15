import { Navigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import type { JSX } from "react";

export function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

// User should not see:
//      Dashboard
//      Protected pages
// Without logging in.

// Solution: ProtectedRoute Component
// What this does
// Checks auth state
// If not logged in → redirect
// If logged in → show page
// No hacks. Clean logic.
