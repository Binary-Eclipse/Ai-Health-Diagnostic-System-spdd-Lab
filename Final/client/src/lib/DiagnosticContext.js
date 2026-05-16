"use client";

import { createContext, useContext, useState } from "react";

const DiagnosticContext = createContext(null);

export function DiagnosticProvider({ children }) {
  const [diagnosticData, setDiagnosticData] = useState({
    file: null,
    scanType: null,
  });

  const setUploadData = (file, scanType) => {
    setDiagnosticData({ file, scanType });
  };

  const clearUploadData = () => {
    setDiagnosticData({ file: null, scanType: null });
  };

  return (
    <DiagnosticContext.Provider value={{ diagnosticData, setUploadData, clearUploadData }}>
      {children}
    </DiagnosticContext.Provider>
  );
}

export function useDiagnostic() {
  const ctx = useContext(DiagnosticContext);
  if (!ctx) throw new Error("useDiagnostic must be used within DiagnosticProvider");
  return ctx;
}
