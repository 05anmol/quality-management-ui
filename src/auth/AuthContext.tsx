import { createContext } from "react";

export type AuthContextType = {
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
// Context object
// “I am declaring that some auth data will exist globally”
// Nothing stored yet.
// Just declaration.

{
  /* <App token={token}>
  <Navbar token={token} />
  <Dashboard token={token} />
</App> */
}

// Problems:
// Props everywhere
// Hard to maintain
// Ugly code
// Breaks as app grows
// This is called prop drilling.
// React needed a solution, so context came into the picture

// Context is a global store that components can read from

// Context lets you store data once and read it anywhere

// No passing props.
// No globals.
// No hacks.

// In ASP.NET:
// You don’t pass User to every controller
// You read it from HttpContext.User
// That is exactly what Context is in React.
// 👉 Context = frontend HttpContext

// Context always has three parts:

// 1️⃣ Context object
// 2️⃣ Provider
// 3️⃣ Consumer

// “React Context allows me to share global state like authentication across components without prop drilling.
// The Provider owns the state and consumers re-render when the context value changes.”
