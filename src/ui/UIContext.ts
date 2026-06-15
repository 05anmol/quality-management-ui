import { createContext } from "react";

export type UIContextType = {
  isLoading: boolean;
  setLoading: (value: boolean) => void;
};

export const UIContext = createContext<UIContextType | undefined>(undefined);
