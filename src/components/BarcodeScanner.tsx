import React, { useEffect, useRef, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { ScanBarcode, AlertCircle, RefreshCw } from "lucide-react";

export default function BarcodeScanner() {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const scannerRef = useRef<any>(null);

  useEffect(() => {
    if (!scannerRef.current) {
      const scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: 250 },
        false
      );

      scanner.render(
        (decodedText: string) => {
          setResult(decodedText);
          setError(null);
        },
        (err: any) => {
          setError(err?.message || "Scan error");
        }
      );

      scannerRef.current = scanner;
    }

    return () => {
      scannerRef.current?.clear().catch(() => {});
    };
  }, []);

  return (
    <div className="p-4 space-y-4">
      
      {/* Title */}
      <div className="flex items-center gap-2 text-xl font-semibold">
        <ScanBarcode />
        Barcode Scanner
      </div>

      {/* Scanner Box */}
      <div className="border rounded-lg p-4 bg-white shadow">
        <div id="reader" />
      </div>

      {/* Result */}
      {result && (
        <div className="p-3 bg-green-100 border border-green-300 rounded-lg">
          <p className="font-semibold text-green-700">Scanned:</p>
          <p className="text-sm">{result}</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="p-3 bg-red-100 border border-red-300 rounded-lg flex items-center gap-2">
          <AlertCircle className="text-red-600" />
          <span className="text-sm">{error}</span>
        </div>
      )}

      {/* Refresh */}
      <button
        onClick={() => window.location.reload()}
        className="flex items-center gap-2 px-4 py-2 border rounded-lg"
      >
        <RefreshCw size={16} />
        Restart Scanner
      </button>
    </div>
  );
}