"use client";

import { SurfaceOverlay } from "dil-ui";

export default function RetroSurfaceDecor({
  showCorners = true,
}: {
  showCorners?: boolean;
}) {
  return (
    <>
      <SurfaceOverlay
        variant="scanlines"
        animated
        opacity={0.04}
        className="portfolio-retro-only fixed z-40"
      />
      {showCorners ? (
        <SurfaceOverlay
          variant="corners"
          tone="primary"
          cornerSize={48}
          cornerThickness={2}
          cornerInset={12}
          opacity={0.25}
          className="portfolio-retro-only fixed"
        />
      ) : null}
    </>
  );
}
