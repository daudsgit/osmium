"use client";

import { useEffect, useState } from "react";

// counts down to a fixed point in the near future (drop launch)
function getTarget() {
  const t = new Date();
  t.setDate(t.getDate() + 2);
  t.setHours(21, 0, 0, 0);
  return t.getTime();
}

export default function Countdown() {
  const [target] = useState(getTarget);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - (now ?? target));
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  const units: [number, string][] = [
    [d, "D"],
    [h, "H"],
    [m, "M"],
    [s, "S"],
  ];

  return (
    <div className="flex items-end gap-5 tabular-nums">
      {units.map(([val, label]) => (
        <div key={label} className="flex items-baseline gap-1">
          <span className="font-display text-2xl text-white sm:text-3xl">
            {now === null ? "--" : String(val).padStart(2, "0")}
          </span>
          <span className="font-script text-lg text-white/70">{label}</span>
        </div>
      ))}
    </div>
  );
}
