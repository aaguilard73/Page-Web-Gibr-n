import React from "react";

export const GlassCard: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => (
  <div
    className={`rounded-2xl border border-white/10 bg-white/5 shadow-[0_8px_40px_rgba(0,0,0,0.25)] backdrop-blur-md ${
      className || ""
    }`}
  >
    {children}
  </div>
);