import React from "react";

export const Chip: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wide text-white/80">
    {children}
  </span>
);