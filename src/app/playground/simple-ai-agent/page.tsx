"use client";

import "highlight.js/styles/github-dark.css";
import AuthGate from "@/components/shared/AuthGate";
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
    <div className="portfolio-page-shell min-h-screen flex flex-col relative">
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
