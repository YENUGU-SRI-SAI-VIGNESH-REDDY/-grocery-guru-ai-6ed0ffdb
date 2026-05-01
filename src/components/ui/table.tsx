import React from "react";

export function Table({ children }: any) {
  return <table className="w-full border">{children}</table>;
}

export function TableHead({ children }: any) {
  return <thead className="bg-gray-100">{children}</thead>;
}

export function TableBody({ children }: any) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children }: any) {
  return <tr className="border-b">{children}</tr>;
}

export function TableHeader({ children }: any) {
  return <th className="text-left p-2 font-semibold">{children}</th>;
}

export function TableCell({ children }: any) {
  return <td className="p-2">{children}</td>;
}