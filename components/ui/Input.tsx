"use client";

import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function Input({ label, className = "", ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm text-gray-600 mb-1">
          {label}
        </label>
      )}

      <input
        className={`w-full border rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 ${className}`}
        {...props}
      />
    </div>
  );
}