import React from "react";

export function Badge({ children, className = "" }: any) {
  return (
    <span
      className={`px-2 py-1 text-xs rounded-full bg-green-100 text-green-700 ${className}`}
    >
      {children}
    </span>
  );
}