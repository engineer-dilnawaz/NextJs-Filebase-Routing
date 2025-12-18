"use client";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const path = usePathname();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <h1 style={{ padding: 0, margin: 0 }}>Not Found</h1>
      <div style={{ height: "20px", width: "2px", backgroundColor: "#ccc" }} />
      <p style={{ padding: 0, margin: 0 }}>
        The page <b style={{ color: "red" }}>{path}</b> you are looking for does
        not exist.
      </p>
    </div>
  );
}
