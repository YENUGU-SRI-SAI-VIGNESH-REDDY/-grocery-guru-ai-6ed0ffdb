import React from "react";

export function Button({ children, className = "", ...props }: any) {
  return (
    <button
      className={`px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}