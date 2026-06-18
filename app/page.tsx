"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [haiku, setHaiku] = useState("");

  const generateHaiku = async () => {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: input,
      }),
    });

    const data = await res.json();
    setHaiku(data.reply);
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
        gap: "12px",
        backgroundColor: "#CDE6C7",
      }}
    >
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="テーマを入力"
        style={{ padding: "8px", width: "200" }}
      />

      <button
        onClick={generateHaiku}
        style={{
          padding: "8px 16px",
        }}
      >
        俳句を生成
      </button>

      <pre>{haiku}</pre>
    </main>
  );
}