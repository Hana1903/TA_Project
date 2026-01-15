// frontend/src/components/TextBlock.jsx
import React from "react";
import { toPoints } from "../utils/text";

export default function TextBlock({ text }) {
  const points = toPoints(text);

  if (points.length > 0) {
    return (
      <ul style={{ paddingLeft: 18, marginTop: 8 }}>
        {points.map((p, i) => (
          <li key={i} style={{ marginBottom: 6, lineHeight: 1.7 }}>
            {p}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p style={{ whiteSpace: "pre-line", lineHeight: 1.8, marginTop: 8 }}>
      {text}
    </p>
  );
}
