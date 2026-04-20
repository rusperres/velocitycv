"use client";

import React from "react";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export default function Textarea({
  label,
  className = "",
  ...props
}: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
          {label}
        </label>
      )}

      <textarea
        className={`w-full bg-[#111827] border border-[#2A3344] rounded-[10px] p-3 text-sm text-[#F9FAFB] placeholder:text-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all duration-200 resize-none ${className}`}
        {...props}
      />
    </div>
  );
}