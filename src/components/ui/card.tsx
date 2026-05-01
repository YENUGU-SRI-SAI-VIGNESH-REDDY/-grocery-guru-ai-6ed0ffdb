import React from "react";

export function Card({ children, className = "" }: any) {
  return (
    <div className={`bg-white rounded-xl shadow border p-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children }: any) {
  return <div className="mb-2">{children}</div>;
}

export function CardTitle({ children }: any) {
  return <h2 className="text-lg font-semibold">{children}</h2>;
}

export function CardContent({ children }: any) {
  return <div>{children}</div>;
}

export function CardDescription({ children }: any) {
  return <p className="text-sm text-gray-500">{children}</p>;
}