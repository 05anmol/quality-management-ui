import { useState } from "react";
import { UIContext } from "./UIContext";

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);

  const setLoading = (value: boolean) => {
    setIsLoading(value);
  };

  return (
    <UIContext.Provider value={{ isLoading, setLoading }}>
      {children}
    </UIContext.Provider>
  );
}
