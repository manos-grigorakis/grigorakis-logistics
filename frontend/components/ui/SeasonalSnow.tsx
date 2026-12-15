"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Lazy load the animation on the client to avoid SSR and unnecessary loading
const Snowfall = dynamic(() => import("react-snowfall"), {
  ssr: false,
});

interface SeasonalSnowProps {
  color?: string;
  snowflakeCount?: number;
}

//Enable snowfall anually from December 1st until January 6th
const isSnowSeason = () => {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();

  return month === 11 || (month === 0 && day <= 6);
};

export default function SeasonalSnow({
  color = "#FFFFFF",
  snowflakeCount = 40,
}: SeasonalSnowProps) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const check = () => {
      setEnabled(isSnowSeason() && !reducedMotion.matches && !document.hidden);
    };

    check();

    const interval = setInterval(check, 60_000);

    reducedMotion.addEventListener("change", check);
    document.addEventListener("visibilitychange", check);

    return () => {
      clearInterval(interval);
      reducedMotion.removeEventListener("change", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  if (!enabled) return null;

  return (
    <Snowfall
      color={color}
      snowflakeCount={snowflakeCount}
      speed={[0.5, 1.2]}
      wind={[-0.5, 0.5]}
      radius={[0.8, 2.8]}
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 50,
        opacity: 0.6,
      }}
    />
  );
}
