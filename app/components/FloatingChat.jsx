"use client";
import { useState } from "react";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!input.trim()) return;
    const newMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();
      const botMessage = {
        role: "assistant",
        content: data.answer || "No response received.",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Error connecting to AI." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#4caf50",
          color: "white",
          border: "none",
          boxShadow: "0 0 15px rgba(76, 175, 80, 0.7)",
          fontSize: "26px",
          cursor: "pointer",
          transition: "all 0.3s ease-in-out",
          zIndex: 1000,
        }}
      >
        {open ? "✖" : "💬"}
      </button>

      {/* Chat Window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "100px",
            right: "24px",
            width: "320px",
            height: "420px",
            background: "#1b4332",
            borderRadius: "16px",
            boxShadow: "0 0 25px rgba(0,0,0,0.5)",
            color: "#f8d7da",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 999,
          }}
        >
          <div
            style={{
              padding: "0.8rem",
              backgroundColor: "#2d6a4f",
              fontWeight: "bold",
              textAlign: "center",
              fontSize: "1rem",
              borderBottom: "1px solid #40916c",
            }}
          >
            🌿 Nicole’s AI Assistant
          </div>

          <div
            style={{
              flex: 1,
              padding: "0.8rem",
              overflowY: "auto",
              background: "#081c15",
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  textAlign: m.role === "user" ? "right" : "left",
                  marginBottom: "0.8rem",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    background:
                      m.role === "user" ? "#52b788" : "rgba(248, 215, 218, 0.1)",
                    color: m.role === "user" ? "#081c15" : "#f8d7da",
                    padding: "0.5rem 0.8rem",
                    borderRadius: "12px",
                    maxWidth: "85%",
                    fontSize: "0.9rem",
                  }}
                >
                  {m.content}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              padding: "0.6rem",
              borderTop: "1px solid #2d6a4f",
              background: "#2d6a4f",
            }}
          >
            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              style={{
                flex: 1,
                border: "none",
                padding: "0.5rem",
                borderRadius: "8px",
                outline: "none",
                fontSize: "0.9rem",
                color: "#1b4332",
              }}
            />
            <button
              onClick={handleSend}
              disabled={loading}
              style={{
                marginLeft: "0.5rem",
                padding: "0.5rem 0.8rem",
                background: "#52b788",
                color: "#1b4332",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {loading ? "..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
