import React from "react";

export function Input({ className = "", ...props }: any) {
  return (
    <input
      className={`w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-green-500 ${className}`}
      {...props}
    />
  );
}