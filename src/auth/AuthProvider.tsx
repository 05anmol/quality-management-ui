import React, { useState } from "react";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token"),
  );

  const login = (token: string) => {
    setToken(token);
    localStorage.setItem("token", token);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {/* “For all children below me, auth data is available” */}
      {children}
    </AuthContext.Provider>
  );

  // Provider:
  // Owns the data
  // Controls updates
  // Triggers re-renders

  // <AuthProvider>
  //   ├── stores token in state
  //   ├── exposes login()
  //   ├── exposes logout()
  //   └── wraps entire app
  // </AuthProvider>
}

// I use React Context to manage authentication state globally.
// The AuthProvider stores the JWT and exposes login/logout methods, and components consume it using a custom hook.

// If we ONLY use memory
// const [token, setToken] = useState(null);
// User logs in
// Token stored in memory
// User refreshes page
// ❌ Token lost
// ❌ User logged out

// If we ONLY use localStorage
// React won’t re-render automatically
// UI won’t react to changes
// You’d manually sync everything

// You might hear:
// “localStorage is insecure”
// Truth:
// localStorage is vulnerable to XSS
// But most learning & many real apps use it
// More secure alternatives exist (HttpOnly cookies)
// We’ll discuss this later
