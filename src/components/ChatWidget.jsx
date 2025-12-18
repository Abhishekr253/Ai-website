import { useEffect, useState, useRef } from "react";
import socket from "../services/socket";
import { getCurrentUserId } from "../services/auth";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi, how can I help you?", timestamp: new Date() },
  ]);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const userId = getCurrentUserId(); // must return logged-in user ID

  useEffect(() => {
    // keep showing the chat widget even when not logged in
    // socket join / history loading still only runs when userId exists
    if (!userId) return; // do nothing if user is not logged in

    // Join chat and request previous messages
    socket.emit("chat:join", { userId });

    // Load chat history
    socket.on("chat:history", (history) => {
      // Load chat history (only override existing messages if we have history)
      const mapped = history.map((msg) => ({
        sender: msg.sender,
        text: msg.text,
        timestamp: msg.timestamp,
      }));
      if (mapped && mapped.length > 0) {
        setMessages(mapped);
      }
      // if no history, keep the initial welcome message
    });

    // Listen for new AI messages
    socket.on("chat:response", (msg) => {
      setMessages((prev) => [...prev, { sender: msg.sender, text: msg.text, timestamp: msg.timestamp }]);
    });

    return () => {
      socket.off("chat:history");
      socket.off("chat:response");
    };
  }, [userId]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);

    socket.emit("chat:message", { userId: getCurrentUserId(), message: input });

    setInput("");
  };

  if (!userId) return null; // hide chat if not logged in

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#6a994e] text-white shadow-lg hover:bg-[#5c8a45]"
      >
        💬
      </button>

      {/* Chat Box */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-96 w-80 flex-col rounded-xl bg-white shadow-xl">

          {/* Header */}
          <div className="flex items-center justify-between rounded-t-xl bg-[#6a994e] px-4 py-3 text-white">
            <span className="font-semibold">BusinessAI</span>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[75%] rounded-lg px-3 py-2 text-sm ${
                  msg.sender === "user"
                    ? "ml-auto bg-[#6a994e] text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                <div>{msg.text}</div>
                {msg.timestamp && (
                  <span className="text-xs text-gray-400">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </span>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2 border-t p-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 rounded-md border px-3 py-2 text-sm focus:outline-none"
            />
            <button
              onClick={sendMessage}
              className="rounded-md bg-[#6a994e] px-4 py-2 text-sm text-white"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
