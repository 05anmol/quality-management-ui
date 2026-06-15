import { useUI } from "../ui/useUI";

export function GlobalLoader() {
  const { isLoading } = useUI();

  if (!isLoading) return null;

  return (
    <div
      style={{
        height: "4px",
        backgroundColor: "#1976d2",
        width: "100%",
        position: "fixed",
        top: 0,
        left: 0,
      }}
    />
  );
}
