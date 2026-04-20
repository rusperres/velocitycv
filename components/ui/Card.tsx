"use client";

import React from "react";

type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-[#111827] border border-[#2A3344] rounded-[16px] p-6 shadow-xl shadow-black/20 ${className}`}
    >
      {children}
    </div>
  );
}