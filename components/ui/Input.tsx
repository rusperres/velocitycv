"use client";

import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Input({ label, className = "", ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
          {label}
        </label>
      )}

      <input
        className={`w-full bg-[#111827] border border-[#2A3344] rounded-[10px] p-3 text-sm text-[#F9FAFB] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200 ${className}`}
        {...props}
      />
    </div>
  );
}