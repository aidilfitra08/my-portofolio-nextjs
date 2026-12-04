export type PlaygroundIconKey =
  | "clock"
  | "image"
  | "globe"
  | "square"
  | "robot"
  | "comments"
  | "fileCode"
  | "calculator"
  | "arrowsRotate"
  | "laptopCode"
  | "lock"
  | "gift"
  | "borderAll";

export interface PlaygroundMenuItem {
  name: string;
  url: `/playground/${string}`;
  iconKey: PlaygroundIconKey;
  category: string;
}

export const PLAYGROUND_MENU_ITEMS: readonly PlaygroundMenuItem[] = [
  {
    name: "Clock Playground",
    url: "/playground/clock",
    iconKey: "clock",
    category: "Utility",
  },
  {
    name: "Favicon Test",
    url: "/playground/favicon-test",
    iconKey: "image",
    category: "Tool",
  },
  {
    name: "IP Checker",
    url: "/playground/ip-checker",
    iconKey: "globe",
    category: "Network",
  },
  {
    name: "Trial Input Box",
    url: "/playground/trial-input-box",
    iconKey: "square",
    category: "UI Lab",
  },
  {
    name: "Simple AI Agent",
    url: "/playground/simple-ai-agent",
    iconKey: "robot",
    category: "AI",
  },
  {
    name: "Chat Room",
    url: "/playground/chat-room",
    iconKey: "comments",
    category: "Realtime",
  },
  {
    name: "HTML Viewer",
    url: "/playground/html-viewer",
    iconKey: "fileCode",
    category: "Editor",
  },
  {
    name: "LLM Token Counter",
    url: "/playground/llm-token-counter",
    iconKey: "calculator",
    category: "AI Tool",
  },
  {
    name: "Format Converter",
    url: "/playground/format-converter",
    iconKey: "arrowsRotate",
    category: "Data",
  },
  {
    name: "Code Test",
    url: "/playground/code-test",
    iconKey: "laptopCode",
    category: "Editor",
  },
  {
    name: "Secret Generator",
    url: "/playground/secret-generator",
    iconKey: "lock",
    category: "Security",
  },
  {
    name: "Easter Egg Hunt",
    url: "/playground/easter-egg-game",
    iconKey: "gift",
    category: "Game",
  },
  {
    name: "Bingo Game",
    url: "/playground/bingo-game",
    iconKey: "borderAll",
    category: "Game",
  },
];
