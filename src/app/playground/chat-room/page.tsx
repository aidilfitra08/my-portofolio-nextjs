"use client";

import { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightFromBracket,
  faCheck,
  faCircle,
  faComment,
  faComments,
  faDice,
  faGamepad,
  faPaperPlane,
  faSignal,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import { Alert, Badge, Button, Card, IconButton, Input, Label } from "dil-ui";

import PlaygroundShell from "../components/PlaygroundShell";

const AVAILABLE_ROOMS = [
  {
    id: 1,
    name: "General",
    description: "General discussion",
    icon: faComment,
  },
  {
    id: 2,
    name: "Tech Talk",
    description: "Technology discussions",
    icon: faTerminal,
  },
  {
    id: 3,
    name: "Random",
    description: "Random conversations",
    icon: faDice,
  },
  {
    id: 4,
    name: "Gaming",
    description: "Gaming discussions",
    icon: faGamepad,
  },
] as const;

export default function ChatRoomPage() {
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<string[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [isInRoom, setIsInRoom] = useState(false);
  const [userName, setUserName] = useState<string>("");
  const [shouldReconnect, setShouldReconnect] = useState(true);
  const [connectionError, setConnectionError] = useState<string>("");
  const wsRef = useRef<WebSocket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const connectWebSocket = () => {
    if (!selectedRoom || !userName.trim()) return;

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }

    if (wsRef.current) {
      wsRef.current.close();
    }

    setConnectionError("");

    const wsUrl = `${process.env.NEXT_PUBLIC_WEB_SOCKET_URL}/${selectedRoom}`;

    try {
      const websocket = new WebSocket(wsUrl);

      const connectionTimeout = setTimeout(() => {
        if (websocket.readyState === WebSocket.CONNECTING) {
          websocket.close();
          const errorMsg =
            "Connection timeout - WebSocket server is not responding";
          setConnectionError(errorMsg);
          setMessages((prev) => [...prev, errorMsg]);
        }
      }, 10000);

      websocket.onopen = () => {
        clearTimeout(connectionTimeout);
        setIsConnected(true);
        setConnectionError("");
        setMessages((prev) => [...prev, "Connected to WebSocket server"]);

        const joinMessage = {
          type: "join",
          room: selectedRoom,
          user: userName,
          timestamp: new Date().toISOString(),
        };
        websocket.send(JSON.stringify(joinMessage));
        setMessages((prev) => [
          ...prev,
          `${userName} joining room ${selectedRoom}...`,
        ]);
        setIsInRoom(true);
      };

      websocket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          switch (data.type) {
            case "message":
              setMessages((prev) => [
                ...prev,
                `${data.sender}: ${data.content}`,
              ]);
              break;
            case "join":
              setMessages((prev) => [...prev, `${data.user} joined the room`]);
              break;
            case "leave":
              setMessages((prev) => [...prev, `${data.user} left the room`]);
              break;
            case "ping":
              setMessages((prev) => [...prev, `${data.user} sent a ping`]);
              break;
            case "user_list":
              setMessages((prev) => [
                ...prev,
                `Users in room: ${data.users.join(", ")}`,
              ]);
              break;
            case "error":
              setMessages((prev) => [...prev, `Error: ${data.message}`]);
              break;
            default:
              setMessages((prev) => [...prev, JSON.stringify(data)]);
          }
        } catch (error) {
          setMessages((prev) => [...prev, `Raw: ${event.data}`]);
          console.error("Failed to parse message:", error);
        }
      };

      websocket.onclose = (event) => {
        clearTimeout(connectionTimeout);
        setIsConnected(false);

        const reasons: Record<number, string> = {
          1000: "Normal closure",
          1001: "Going away",
          1002: "Protocol error",
          1003: "Unsupported data type",
          1006: "Connection lost (no close frame)",
          1011: "Server error",
          1012: "Service restart",
        };
        const closeReason =
          reasons[event.code] || event.reason || "Unknown reason";

        setMessages((prev) => [
          ...prev,
          `Connection closed (Code: ${event.code} - ${closeReason})`,
        ]);

        if (event.code !== 1000 && isConnected) {
          setConnectionError(
            `Connection lost unexpectedly (Code ${event.code}: ${closeReason}).`
          );
        }

        if (shouldReconnect && isInRoom && selectedRoom && userName.trim()) {
          setMessages((prev) => [
            ...prev,
            "Attempting to reconnect in 3 seconds...",
          ]);
          reconnectTimeoutRef.current = setTimeout(() => {
            connectWebSocket();
          }, 3000);
        }
      };

      websocket.onerror = (error) => {
        clearTimeout(connectionTimeout);
        console.error("WebSocket error:", error);
        const errorMsg = "WebSocket server is offline";
        setConnectionError(errorMsg);
        setMessages((prev) => [...prev, errorMsg]);
      };

      setWs(websocket);
      wsRef.current = websocket;
    } catch (error) {
      const errorMsg = `Failed to create WebSocket connection: ${error}`;
      setConnectionError(errorMsg);
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  useEffect(() => {
    return () => {
      setShouldReconnect(false);
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const joinRoom = () => {
    if (selectedRoom && userName.trim()) {
      setShouldReconnect(true);
      setMessages([]);
      setConnectionError("");
      connectWebSocket();
    }
  };

  const leaveRoom = () => {
    setShouldReconnect(false);

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }

    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: "leave",
          room: selectedRoom,
          user: userName,
          timestamp: new Date().toISOString(),
        })
      );
      setMessages((prev) => [...prev, "You left the room"]);
    }

    if (wsRef.current) {
      wsRef.current.close();
    }

    setIsInRoom(false);
    setIsConnected(false);
    setWs(null);
    wsRef.current = null;
    setSelectedRoom(null);
    setUserName("");
    setMessages([]);
    setConnectionError("");
  };

  const sendMessage = () => {
    if (ws && ws.readyState === WebSocket.OPEN && inputMessage.trim()) {
      ws.send(
        JSON.stringify({
          type: "message",
          room: selectedRoom,
          content: inputMessage,
          timestamp: new Date().toISOString(),
          sender: userName,
        })
      );
      setInputMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendPing = () => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(
        JSON.stringify({
          type: "ping",
          room: selectedRoom,
          user: userName,
          timestamp: new Date().toISOString(),
        })
      );
    }
  };

  const getConnectionStatus = () => {
    if (!ws) return "Not initialized";
    switch (ws.readyState) {
      case WebSocket.CONNECTING:
        return "Connecting...";
      case WebSocket.OPEN:
        return "Connected";
      case WebSocket.CLOSING:
        return "Closing...";
      case WebSocket.CLOSED:
        return "Closed";
      default:
        return "Unknown";
    }
  };

  const generateRandomUser = () => {
    const adjectives = ["Cool", "Smart", "Fast", "Bright", "Lucky"];
    const nouns = ["User", "Player", "Coder", "Gamer", "Dev"];
    const randomAdj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const randomNoun = nouns[Math.floor(Math.random() * nouns.length)];
    const randomNum = Math.floor(Math.random() * 100);
    setUserName(`${randomAdj}${randomNoun}${randomNum}`);
  };

  const activeRoomMeta = AVAILABLE_ROOMS.find((r) => r.id === selectedRoom);

  if (!isInRoom) {
    return (
      <PlaygroundShell
        title="Chat Room Lobby"
        retroTitle="[CHAT_ROOM_LOBBY]"
        subtitle="Join a realtime WebSocket channel by picking a username and room."
        retroCommand="./connect --room"
        icon={faComments}
        maxWidth="2xl"
      >
        <Card padding="none" className="portfolio-card p-6 md:p-8 space-y-6">
          {connectionError ? (
            <Alert variant="danger" title="Connection Error">
              {connectionError}
            </Alert>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="chat-username" className="text-xs font-bold">
              Username
            </Label>
            <div className="flex gap-2">
              <Input
                id="chat-username"
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your display name..."
                className="flex-1 bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
              />
              <IconButton
                type="button"
                variant="outline"
                size="md"
                onClick={generateRandomUser}
                aria-label="Generate random username"
                title="Generate random name"
                icon={<FontAwesomeIcon icon={faDice} className="w-4 h-4" />}
              />
            </div>
          </div>

          <fieldset className="space-y-3">
            <legend className="text-xs font-bold text-[var(--dil-color-text)]">
              Select Room
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AVAILABLE_ROOMS.map((room) => {
                const isSelected = selectedRoom === room.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedRoom(room.id)}
                    className={`text-left p-4 rounded-[var(--dil-radius-md)] border-2 cursor-pointer flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dil-color-primary-text)] ${
                      isSelected
                        ? "border-[var(--dil-color-primary-text)] bg-[var(--dil-color-surface-subtle)] shadow-[var(--dil-shadow-sm)]"
                        : "border-[var(--dil-color-border)] bg-[var(--dil-color-surface)]"
                    }`}
                  >
                    <div className="w-9 h-9 rounded-[var(--dil-radius-sm)] bg-[var(--dil-color-surface-subtle)] border border-[var(--dil-color-border)] flex items-center justify-center shrink-0">
                      <FontAwesomeIcon
                        icon={room.icon}
                        className="text-base text-[var(--dil-color-primary-text)]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-sm text-[var(--dil-color-text)]">
                        {room.name}
                      </p>
                      <p className="text-xs text-[var(--dil-color-muted-text)] truncate">
                        {room.description}
                      </p>
                    </div>
                    {isSelected ? (
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[var(--dil-color-primary-text)] shrink-0"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={joinRoom}
            disabled={!selectedRoom || !userName.trim()}
            className="w-full font-bold"
          >
            {selectedRoom && userName.trim()
              ? "Connect to Room"
              : "Enter Username & Pick a Room"}
          </Button>

          {selectedRoom && userName.trim() ? (
            <Alert variant="info" className="text-xs">
              Ready to join <strong>{activeRoomMeta?.name}</strong> as{" "}
              <strong>{userName}</strong>.
            </Alert>
          ) : null}
        </Card>
      </PlaygroundShell>
    );
  }

  return (
    <main className="portfolio-page-shell min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Card padding="none" className="portfolio-card overflow-hidden">
          {/* Room Header */}
          <div className="border-b border-[var(--dil-color-border)] p-4 md:p-6 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={activeRoomMeta?.icon ?? faComments}
                className="text-xl text-[var(--dil-color-primary-text)]"
              />
              <div>
                <h1 className="portfolio-heading text-xl md:text-2xl font-bold text-[var(--dil-color-text)]">
                  {activeRoomMeta?.name ?? "Chat Room"}
                </h1>
                <p className="text-xs text-[var(--dil-color-muted-text)]">
                  Signed in as <strong>{userName}</strong>
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={leaveRoom}
              className="font-semibold"
            >
              <FontAwesomeIcon
                icon={faArrowRightFromBracket}
                className="w-3.5 h-3.5"
              />
              <span>Disconnect</span>
            </Button>
          </div>

          {connectionError ? (
            <div className="p-4">
              <Alert variant="danger" title="Connection Error">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span>{connectionError}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      setConnectionError("");
                      connectWebSocket();
                    }}
                  >
                    Retry
                  </Button>
                </div>
              </Alert>
            </div>
          ) : null}

          {/* Status bar */}
          <div className="border-b border-[var(--dil-color-border)] px-4 py-3 bg-[var(--dil-color-surface-subtle)] flex items-center justify-between flex-wrap gap-3 text-xs">
            <div className="flex items-center gap-3">
              <Badge
                variant={isConnected ? "primary" : "outline"}
                className={`inline-flex items-center gap-1.5 normal-case tracking-normal ${
                  isConnected ? "" : "text-[var(--dil-color-danger-text)]"
                }`}
              >
                <FontAwesomeIcon icon={faCircle} className="w-2 h-2" />
                <span>{isConnected ? "Connected" : "Disconnected"}</span>
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-[var(--dil-color-muted-text)]">
                <FontAwesomeIcon icon={faSignal} className="w-3 h-3" />
                <span>{getConnectionStatus()}</span>
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              size="xs"
              onClick={sendPing}
              disabled={!isConnected}
            >
              Send Ping
            </Button>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto bg-[var(--dil-color-surface-subtle)] p-4 md:p-6 portfolio-mono text-sm border-b border-[var(--dil-color-border)]">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-center">
                <p className="text-[var(--dil-color-muted-text)] text-xs">
                  No messages yet. Start the conversation below.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className="text-[var(--dil-color-text)] wrap-break-words"
                  >
                    <span className="text-[var(--dil-color-muted-text)] text-xs mr-2">
                      [{new Date().toLocaleTimeString()}]
                    </span>
                    <span>{message}</span>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 md:p-5 bg-[var(--dil-color-surface)] flex gap-2">
            <Input
              aria-label="Chat message"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={`Message as ${userName}...`}
              className="flex-1 bg-[var(--dil-color-surface-subtle)] border-2 border-[var(--dil-color-border)] text-sm"
              disabled={!isConnected}
            />
            <IconButton
              type="button"
              variant="primary"
              size="md"
              onClick={sendMessage}
              disabled={!isConnected || !inputMessage.trim()}
              aria-label="Send message"
              icon={<FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />}
            />
          </div>
        </Card>
      </div>
    </main>
  );
}
