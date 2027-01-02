import { useEffect } from "react";
import { loadIntercom } from "@/lib/intercom";

// Loads the Intercom widget after hydration completes. Previously this ran as
// a raw inline <script> in the HTML shell, which (when document.readyState
// was already "complete" by the time it executed) synchronously inserted an
// <iframe> into <body> mid-hydration, corrupting React's node-matching walk
// and triggering a hydration-mismatch error. Doing it in an effect guarantees
// it only touches the DOM after React has taken over.

// Intercom's widget is a few hundred kB of third-party JavaScript. Injecting it
// as soon as the effect runs makes it compete with hydration and with the hero
// image for bandwidth and main thread, which shows up directly in LCP. Waiting
// for the browser to go idle (with a timeout so it always loads) costs nothing
// visible — the launcher appears a moment later in the corner — and keeps it off
// the critical path.
function whenIdle(fn: () => void): () => void {
  if (typeof window.requestIdleCallback === "function") {
    const handle = window.requestIdleCallback(fn, { timeout: 3000 });
    return () => window.cancelIdleCallback?.(handle);
  }
  const handle = window.setTimeout(fn, 2000);
  return () => window.clearTimeout(handle);
}

export default function Intercom() {
  // A click on a live chat button can start the load sooner (openIntercom).
  useEffect(() => whenIdle(loadIntercom), []);

  return null;
}
