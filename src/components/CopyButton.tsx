import { useEffect, useRef, useState } from "react";
import { Check, Copy, AlertCircle, type LucideIcon } from "lucide-react";
import { safeCopyText } from "../lib/art2pal/clipboard";

interface CopyButtonProps {
  text: string | (() => { value: string; success?: string });
  label?: string;
  title?: string;
  icon?: LucideIcon;
  className?: string;
}

export function CopyButton({ text, label = "Copy", title, icon: Icon = Copy, className = "px-3 py-1.5 text-sm" }: CopyButtonProps) {
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string }>();
  const timer = useRef<number>(undefined);
  const request = useRef(0);

  useEffect(() => () => {
    request.current++;
    window.clearTimeout(timer.current);
  }, []);

  const handleCopy = async () => {
    const attempt = ++request.current;
    const { value, success = "Copied" } = typeof text === "string" ? { value: text } : text();
    const ok = await safeCopyText(value);
    if (attempt !== request.current) return;
    window.clearTimeout(timer.current);
    setFeedback({ ok, message: ok ? success : "Copy failed" });
    timer.current = window.setTimeout(() => setFeedback(undefined), 2200);
  };

  const StatusIcon = feedback ? (feedback.ok ? Check : AlertCircle) : Icon;
  return (
    <button type="button" onClick={handleCopy} title={title} aria-live="polite"
      className={`sp-button-secondary ${className} ${feedback?.ok === false ? "text-danger" : ""}`}>
      <StatusIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
      {feedback?.message ?? label}
    </button>
  );
}
