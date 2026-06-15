import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AuthProvider } from "./auth/AuthProvider.tsx";
import { UIProvider } from "./ui/UIProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <UIProvider>
        <App />
      </UIProvider>
    </AuthProvider>
  </StrictMode>,
);

// auth/
//  ├── AuthContext.ts   (types + context)
//  ├── AuthProvider.tsx (component)
//  └── useAuth.ts       (hook)

// App start
//  → AuthProvider reads token
//  → Router decides page
//  → ProtectedRoute checks auth
//  → Login stores token
//  → Context updates
//  → Axios sends token
//  → Logout clears token
//  → App re-renders

// “I manage authentication using React Context, protect routes using a wrapper component, and
// handle API authorization using Axios interceptors. Routing is handled client-side with React Router.”
