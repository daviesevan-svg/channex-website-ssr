import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { onIntercomOpen, openIntercom } from "@/lib/intercom";

const FALLBACK_EMAIL = "hello@channex.io";

const LiveChatButton = () => {
  const [status, setStatus] = useState<"idle" | "opening" | "unavailable">("idle");

  // Clears the fallback if a slow messenger opens after we gave up on it.
  useEffect(() => onIntercomOpen(() => setStatus("idle")), []);

  const open = async () => {
    if (status === "opening") return;
    setStatus("opening");
    setStatus((await openIntercom()) ? "idle" : "unavailable");
  };

  return (
    <div>
      <button
        type="button"
        onClick={open}
        aria-disabled={status === "opening"}
        className="btn-outline h-10 px-4 text-[15px] aria-disabled:cursor-wait aria-disabled:opacity-70"
      >
        <MessageSquare size={16} aria-hidden="true" />
        {status === "opening" ? "Opening chat…" : "Open live chat"}
      </button>
      <div role="status">
        {status === "unavailable" && (
          <p className="mt-3 text-sm leading-relaxed">
            Live chat isn't available right now. Email us at{" "}
            <a href={`mailto:${FALLBACK_EMAIL}`} className="text-link">{FALLBACK_EMAIL}</a>.
          </p>
        )}
      </div>
    </div>
  );
};

export default LiveChatButton;
