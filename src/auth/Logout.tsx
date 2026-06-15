import { useAuth } from "./useAuth.ts";

export function LogoutButton() {
  const { logout } = useAuth();

  return <button onClick={logout}>Logout</button>;
}
