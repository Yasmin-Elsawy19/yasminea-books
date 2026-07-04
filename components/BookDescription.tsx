"use client";

import { useState } from "react";

interface BookDescriptionProps {
  description: string;
}

export default function BookDescription({
  description,
}: BookDescriptionProps) {
  const [expanded, setExpanded] = useState(false);

  if (!description) {
    return (
      <p className="mt-8 text-gray-500">
        No description available.
      </p>
    );
  }

  return (
    <div className="mt-8">

      <p
        className={`leading-8 text-gray-700 transition-all ${
          expanded ? "" : "line-clamp-6"
        }`}
      >
        {description.replace(/<[^>]*>/g, "")}
      </p>

      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-4 font-semibold text-blue-600 transition hover:text-blue-700"
      >
        {expanded ? "Read Less ↑" : "Read More ↓"}
      </button>

    </div>
  );
}