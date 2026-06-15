import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth.ts";
import { LogoutButton } from "../auth/Logout";

export function Navbar() {
  const { token } = useAuth();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "12px",
        borderBottom: "1px solid #ccc",
      }}
    >
      <strong>Quality Management</strong>

      <div>
        {!token && <Link to="/login">Login</Link>}
        {token && <LogoutButton />}
      </div>
    </div>
  );
}
