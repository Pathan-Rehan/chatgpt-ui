
import  { useState } from "react";
import {
  PanelLeft,
  SquarePen,
  Search,
  FolderPlus,
  MoreHorizontal,
  ChevronRight,
  Plus,
  Mic,
  AudioLines,
  Gift,
  ChevronDown,
  Code2,
} from "lucide-react";

import "./App.css";

const chatHistory = [
  "Vitest Configuration Requirements",
  "High-Precision Floating-Point Arithmetic",
  "Backend Technology Selection Analysis",
  "Evaluating the React Framework",
  "Anonymous Function Analysis",
  "Redis Alternative to Swagger Display",
  "Chokidar File Watching Principles",
  "Song Recommendations",
];

function App() {
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeChat, setActiveChat] = useState(null);

  const newChat = () => {
    setMessage("");
    setActiveChat(null);
  };

  const filteredChats = chatHistory.filter((chat) =>
    chat.toLowerCase().includes(message.toLowerCase())
  );

  return (
    <div className="app">

      {/* LEFT SIDEBAR */}
      {sidebarOpen && (
        <aside className="sidebar">

          <div className="sidebar-header">
            <div className="logo">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2.5a5 5 0 0 0-4.9 4
                  5 5 0 0 0-3.1 8.5
                  5 5 0 0 0 5.4 6.5
                  5 5 0 0 0 8.2-2
                  5 5 0 0 0 3.1-8.5
                  5 5 0 0 0-5.4-6.5
                  A5 5 0 0 0 12 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="m8 6 8 4.5v7M4.5 10l8 4.5
                  M7 18l8-4.5 4.5 2.5
                  M12 2.5v9M4 15l8-4.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <button
              className="icon-btn"
              onClick={() => setSidebarOpen(false)}
            >
              <PanelLeft size={21} />
            </button>
          </div>

          {/* NAVIGATION */}
          <div className="nav-menu">

            <button className="nav-item selected" onClick={newChat}>
              <SquarePen size={20} />
              <span>New Chat</span>
            </button>

            <button
              className="nav-item"
              onClick={() => setSearch(!search)}
            >
              <Search size={21} />
              <span>Search Chats</span>
            </button>

            <button className="nav-item">
              <FolderPlus size={21} />
              <span>Projects</span>
            </button>

            <button className="nav-item">
              <Code2 size={21} />
              <span>Codex</span>
            </button>

            <button className="nav-item">
              <MoreHorizontal size={21} />
              <span>More</span>
            </button>

          </div>

          {/* GPT SECTION */}
          <div className="gpt-section">
            <span>GPTs</span>
            <ChevronRight size={15} />
          </div>

          {/* CHAT HISTORY */}
          <div className="history-section">

            <div className="history-title">
              {search ? "Search Chats" : "Recent"}
            </div>

            {search && (
              <input
                className="search-input"
                placeholder="Search conversations..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            )}

            <div className="chat-list">
              {filteredChats.map((chat, index) => (
                <button
                  key={index}
                  className={`chat-history-item ${
                    activeChat === chat ? "active-chat" : ""
                  }`}
                  onClick={() => setActiveChat(chat)}
                >
                  <span>{chat}</span>
                  {index === 6 && <span className="blue-dot" />}
                </button>
              ))}
            </div>

          </div>

          {/* USER PROFILE */}
          <div className="profile-section">
            <div className="avatar">SU</div>

            <div className="profile-info">
              <div className="username">superwindcloud</div>
              <div className="account-type">Personal Account</div>
            </div>
          </div>

        </aside>
      )}

      {/* MAIN CONTENT */}
      <main className="main-content">

{sidebarOpen && (
  <button
    className="sidebar-backdrop"
    aria-label="Close sidebar"
    onClick={() => setSidebarOpen(false)}
  />
)}


        {/* TOP HEADER */}
        <header className="top-header">

          <div className="header-left">

            {!sidebarOpen && (
              <button
                className="icon-btn"
                onClick={() => setSidebarOpen(true)}
              >
                <PanelLeft size={21} />
              </button>
            )}

            <button className="model-selector">
              ChatGPT
              <ChevronDown size={17} />
            </button>

          </div>

          <button className="trial-button">
            <Gift size={17} />
            Free Trial
          </button>

        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-section">

          <h1>
            {activeChat || "What can I help with?"}
          </h1>

          {/* MESSAGE INPUT */}
          <div className="input-container">

            <button className="attach-button" title="Add attachment">
              <Plus size={24} />
            </button>

            <textarea
              placeholder="Ask anything"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  if (message.trim()) {
                    console.log("Message:", message);
                    setMessage("");
                  }
                }
              }}
              rows={1}
            />

            <button className="mic-button" title="Microphone">
              <Mic size={21} />
            </button>

            <button className="voice-button" title="Voice mode">
              <AudioLines size={22} />
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;
