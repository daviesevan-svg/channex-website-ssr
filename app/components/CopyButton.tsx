import { useState } from "react";
import { Check, Copy } from "lucide-react";

const CopyButton = ({ text, label = "Copy" }: { text: string; label?: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied; the text stays selectable.
    }
  };
  return (
    <button type="button" onClick={copy} className="flex items-center gap-1.5 text-sm text-white/80 hover:text-white">
      {copied ? <Check size={15} /> : <Copy size={15} />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
};

export default CopyButton;
