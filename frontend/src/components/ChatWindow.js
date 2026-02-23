import { useState, useRef, useEffect } from "react";
import { sendMessage } from "../services/api";
import { getSessionId } from "../utils/session";

export default function ChatWindow() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sessionId = getSessionId();
  const bottomRef = useRef();

  // auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend() {
    if (!input.trim()) return;

    const userMsg = {
      role: "user",
      text: input,
      time: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    const res = await sendMessage(sessionId, input);

    const botMsg = {
      role: "assistant",
      text: res.reply,
      time: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, botMsg]);
    setInput("");
    setLoading(false);
  }

  function newChat() {
    localStorage.removeItem("sessionId");
    window.location.reload();
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h2>AI Support Assistant</h2>
        <button style={styles.newChatBtn} onClick={newChat}>
          New Chat
        </button>
      </div>

      <div style={styles.chatBox}>
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf: m.role === "user" ? "flex-end" : "flex-start",
              background:
                m.role === "user" ? "#007bff" : "#f1f1f1",
              color: m.role === "user" ? "white" : "black"
            }}
          >
            <div>{m.text}</div>
            <small style={styles.time}>{m.time}</small>
          </div>
        ))}

        {loading && (
          <div style={styles.loading}>AI is typing...</div>
        )}

        <div ref={bottomRef} />
      </div>

      <div style={styles.inputArea}>
        <input
          style={styles.input}
          value={input}
          placeholder="Type your question..."
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
        />
        <button style={styles.sendBtn} onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: 600,
    margin: "40px auto",
    border: "1px solid #ddd",
    borderRadius: 10,
    display: "flex",
    flexDirection: "column",
    height: "80vh",
    fontFamily: "Arial"
  },

  header: {
    padding: 15,
    borderBottom: "1px solid #ddd",
    display: "flex",
    justifyContent: "space-between"
  },

  newChatBtn: {
    padding: "6px 12px",
    border: "none",
    borderRadius: 5,
    background: "#333",
    color: "white",
    cursor: "pointer"
  },

  chatBox: {
    flex: 1,
    padding: 15,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: 10
  },

  message: {
    padding: 12,
    borderRadius: 12,
    maxWidth: "70%"
  },

  time: {
    display: "block",
    fontSize: 10,
    marginTop: 5,
    opacity: 0.7
  },

  loading: {
    fontStyle: "italic",
    color: "gray"
  },

  inputArea: {
    display: "flex",
    borderTop: "1px solid #ddd"
  },

  input: {
    flex: 1,
    padding: 12,
    border: "none",
    outline: "none"
  },

  sendBtn: {
    padding: "0 20px",
    border: "none",
    background: "#007bff",
    color: "white",
    cursor: "pointer"
  }
};