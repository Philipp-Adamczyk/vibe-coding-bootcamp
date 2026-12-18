"use client";

import { useState } from "react";

// Erste Farbe = ursprünglicher Hintergrund (wie in app/globals.css definiert)
const BACKGROUND_COLORS = [
  "#FFFFFF",
  "#FDF0EC", // warmer Akzent-Hauch (passend zu --color-accent)
  "#F1F5F9", // kühles Grau-Blau
  "#FEF9E7", // zartes Sand-Gelb
];

export default function BackgroundColorButton() {
  const [index, setIndex] = useState(0);

  function handleClick() {
    const nextIndex = (index + 1) % BACKGROUND_COLORS.length;
    setIndex(nextIndex);
    document.body.style.backgroundColor = BACKGROUND_COLORS[nextIndex];
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="mt-8 rounded-full border border-[var(--color-accent)] px-5 py-2 text-sm font-medium text-[var(--color-dark)] transition-colors hover:bg-[var(--color-accent)] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
    >
      Hintergrund wechseln
    </button>
  );
}
