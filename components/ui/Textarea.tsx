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
        <label className="block text-sm text-gray-600 mb-1">
          {label}
        </label>
      )}

      <textarea
        className={`w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 resize-none ${className}`}
        {...props}
      />
    </div>
  );
}