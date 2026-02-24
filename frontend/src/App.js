import { useState } from "react";
import axios from "axios";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const sessionId = "session1";

  const sendMessage = async () => {
    const userMsg = { role: "user", content: input };
    setMessages([...messages, userMsg]);

    const res = await axios.post("https://ai-support-assistant-qsbz.onrender.com/chat", {
      message: input,
      sessionId
    });

    setMessages(prev => [...prev, res.data]);
    setInput("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>AI Support Assistant</h2>

      {messages.map((m, i) => (
        <div key={i}><b>{m.role}:</b> {m.content}</div>
      ))}

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;