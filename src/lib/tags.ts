export const TAGS = [
  "agents",
  "ai",
  "cloud",
  "databases",
  "robotics",
  "systems",
  "testing",
  "tools",
] as const;

export type Tag = (typeof TAGS)[number];
