"use client";

import "highlight.js/styles/github-dark.css";
import AuthGate from "../../../components/AuthGate";
import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import InputArea from "./components/InputArea";
import { useChatLogic } from "./hooks/useChatLogic";

export default function SimpleAIAgentPage() {
  return (
    <AuthGate>
      {(token, logout) => <Chat token={token} onLogout={logout} />}
    </AuthGate>
  );
}

function Chat({ token, onLogout }: { token: string; onLogout: () => void }) {
  const {
    messages,
    input,
    setInput,
    isLoading,
    isListening,
    speechSupported,
    sendMessage,
    clearHistory,
    toggleListening,
    handleKeyPress,
  } = useChatLogic(token);

  return (
    <div className="min-h-screen bg-[#f5f5f0] dark:bg-[#0a0a0a] flex flex-col relative">
      {/* Scanlines effect */}
      <div className="scanlines pointer-events-none" />

      {/* Retro grid background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
            linear-gradient(rgba(0, 255, 65, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.3) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <ChatHeader
        onClearHistory={clearHistory}
        onLogout={onLogout}
        speechSupported={speechSupported}
      />

      <ChatMessages messages={messages} isLoading={isLoading} />

      <InputArea
        input={input}
        onInputChange={setInput}
        onSendMessage={sendMessage}
        isLoading={isLoading}
        speechSupported={speechSupported}
        isListening={isListening}
        onToggleListening={toggleListening}
        onKeyPress={handleKeyPress}
      />
    </div>
  );
}
