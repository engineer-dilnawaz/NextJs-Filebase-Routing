"use client";

import { useParams } from "next/navigation";

export default function NotFound() {
  const params = useParams();
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <h1 style={{ padding: 0, margin: 0 }}>Blog Not Found</h1>
      <div style={{ height: "20px", width: "2px", backgroundColor: "#ccc" }} />
      <p style={{ padding: 0, margin: 0 }}>
        The blog id <b style={{ color: "red" }}>{params.blogID}</b> you are
        looking for does not exist.
      </p>
    </div>
  );
}
