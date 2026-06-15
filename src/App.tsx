import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login.tsx";
import { ProtectedRoute } from "./auth/ProtectedRoute.tsx";
import { Navbar } from "./components/Navbar.tsx";
import { GlobalLoader } from "./components/GlobalLoader.tsx";

function Dashboard() {
  return <h1>Dashboard (Protected)</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <GlobalLoader />
      <Navbar />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// Login
//  → API call
//  → JWT returned
//  → AuthContext.login()
//  → token stored
//  → Axios auto-attaches token
//  → Protected routes unlocked
//  → Logout clears everything
