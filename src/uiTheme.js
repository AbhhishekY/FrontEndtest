export const conditionTheme = {
  adhd: {
    color: "#FF6B6B",
    emoji: "🧠",
  },
  autism: {
    color: "#4D96FF",
    emoji: "🧩",
  },
  depression: {
    color: "#FFD93D",
    emoji: "🌤️",
  },
  anxiety: {
    color: "#C77DFF",
    emoji: "🌙",
  },
};

export function getConditionTheme(type) {
  return conditionTheme[type] ?? { color: "#FF9A3C", emoji: "✨" };
}
