import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export function useAuth() {
  const context = useContext(AuthContext);
  // “Give me the global auth data”
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

// Context Consumer

// useState → stores data
// Context  → shares data
// useAuth  → reads data