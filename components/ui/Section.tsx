import React from "react";

export const Section: React.FC<{
  id?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ id, className, children }) => (
  <section id={id} className={`py-16 md:py-24 ${className || ""}`}>
    <div className="mx-auto w-full max-w-6xl px-5 md:px-8">{children}</div>
  </section>
);