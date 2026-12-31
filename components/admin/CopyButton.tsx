"use client";
import { useState } from "react";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [result, setResult] = useState("");
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setResult("Copied."); }
    catch { setResult("Your browser blocked copying. Select the text and copy it yourself."); }
  };
  return <><button className="btn small" type="button" onClick={copy}>{label}</button><span role="status">{result}</span></>;
}
