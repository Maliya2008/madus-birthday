/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";

interface FloatingItem {
  id: number;
  type: "balloon" | "heart" | "petal" | "sparkle";
  symbol: string;
  left: string;
  delay: string;
  size: string;
  duration: string;
  color: string;
}

const MEMORIES_SYMBOLS = ["🎈", "💖", "🌸", "⭐", "✨", "👑", "🦄", "🎂"];

export default function FloatingElements() {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const defaultItems: FloatingItem[] = Array.from({ length: 24 }).map((_, idx) => {
      const typeRand = Math.random();
      let type: "balloon" | "heart" | "petal" | "sparkle" = "petal";
      let symbol = "🌸";

      if (typeRand < 0.25) {
        type = "balloon";
        symbol = "🎈";
      } else if (typeRand < 0.50) {
        type = "heart";
        symbol = "💖";
      } else if (typeRand < 0.75) {
        type = "sparkle";
        symbol = Math.random() > 0.5 ? "✨" : "⭐";
      }

      const left = `${Math.floor(Math.random() * 92) + 4}%`;
      const delay = `${(Math.random() * 12).toFixed(1)}s`;
      const size = `${Math.floor(Math.random() * 18) + 14}px`;
      const duration = `${(Math.random() * 10 + 10).toFixed(1)}s`;

      const colors = ["#ffb3c6", "#ff85a1", "#ffd3e2", "#fff0f6", "#ffe5ec", "#ffd43b"];
      const color = colors[Math.floor(Math.random() * colors.length)];

      return {
        id: idx,
        type,
        symbol,
        left,
        delay,
        size,
        duration,
        color,
      };
    });

    setItems(defaultItems);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {/* Background soft golden sparkles */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-[10%] left-[20%] w-2 h-2 rounded-full bg-yellow-300 animate-pulse sparkle-slow" />
        <div className="absolute top-[30%] left-[80%] w-3 h-3 rounded-full bg-pink-300 animate-pulse sparkle-fast" />
        <div className="absolute top-[70%] left-[15%] w-1.5 h-1.5 rounded-full bg-white animate-pulse sparkle-slow" />
        <div className="absolute top-[85%] left-[85%] w-2.5 h-2.5 rounded-full bg-rose-400 animate-pulse sparkle-fast" />
        <div className="absolute top-[50%] left-[45%] w-2 h-2 rounded-full bg-yellow-200 animate-pulse sparkle-slow" />
      </div>

      {/* Floating party elements */}
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute font-sans select-none"
          style={{
            bottom: "-50px",
            left: item.left,
            animationName: "float-balloon",
            animationDuration: item.duration,
            animationTimingFunction: "linear",
            animationDelay: item.delay,
            animationIterationCount: "infinite",
            fontSize: item.size,
            filter: `drop-shadow(0 2px 4px rgba(255,105,180,0.15))`,
            transform: "translateY(110vh)",
          }}
        >
          {item.symbol === "🎈" ? (
            <span
              style={{
                filter: `hue-rotate(${Math.floor(Math.random() * 30) - 15}deg)`,
              }}
            >
              🎈
            </span>
          ) : (
            <span style={{ color: item.color }}>{item.symbol}</span>
          )}
        </div>
      ))}
    </div>
  );
}
