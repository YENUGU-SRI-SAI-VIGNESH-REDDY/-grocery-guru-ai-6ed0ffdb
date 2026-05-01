import React from "react";

export function Select({ children, ...props }: any) {
  return (
    <select
      className="w-full px-3 py-2 border rounded-lg"
      {...props}
    >
      {children}
    </select>
  );
}

export function SelectItem({ children, value }: any) {
  return <option value={value}>{children}</option>;
}

// Dummy wrappers to avoid breaking imports
export function SelectTrigger({ children }: any) {
  return <>{children}</>;
}

export function SelectContent({ children }: any) {
  return <>{children}</>;
}

export function SelectValue() {
  return null;
}