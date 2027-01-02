// Loads the Intercom widget and opens it on request. Browser only.

interface IntercomFn {
  (...args: unknown[]): void;
  q?: unknown[];
  c?: (args: unknown[]) => void;
  booted?: boolean;
}

declare global {
  interface Window {
    intercomSettings?: { api_base: string; app_id: string };
    Intercom?: IntercomFn;
  }
}

const APP_ID = "odbfthyr";
const OPEN_TIMEOUT_MS = 8000;

let started = false;
let failed = false;
let isOpen = false;
let pending: Promise<boolean> | null = null;
const listeners = new Set<(open: boolean) => void>();

const notify = (open: boolean) => listeners.forEach((listener) => listener(open));

const fail = () => {
  failed = true;
  notify(false);
};

export function loadIntercom() {
  window.intercomSettings = { api_base: "https://api-iam.intercom.io", app_id: APP_ID };

  if (started) {
    if (!failed) window.Intercom?.("reattach_activator");
    return;
  }
  started = true;

  if (typeof window.Intercom === "function") {
    window.Intercom("reattach_activator");
    window.Intercom("update", window.intercomSettings);
  } else {
    const i = ((...args: unknown[]) => i.c?.(args)) as IntercomFn;
    i.q = [];
    i.c = (args: unknown[]) => i.q?.push(args);
    window.Intercom = i;

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = `https://widget.intercom.io/widget/${APP_ID}`;
    script.onerror = fail;
    // Some blockers swap in an empty script, which loads but never boots.
    script.onload = () => {
      if (!window.Intercom?.booted) fail();
    };
    document.body.appendChild(script);
  }

  // Registered up front so we know when the corner launcher opened it:
  // Intercom doesn't fire onShow again for a messenger that is already open.
  window.Intercom("onShow", () => {
    isOpen = true;
    notify(true);
  });
  window.Intercom("onHide", () => {
    isOpen = false;
  });
}

/** Calls `listener` whenever the messenger opens. Returns an unsubscribe. */
export function onIntercomOpen(listener: () => void) {
  const wrapped = (open: boolean) => {
    if (open) listener();
  };
  listeners.add(wrapped);
  return () => {
    listeners.delete(wrapped);
  };
}

/**
 * Opens the messenger, starting the load early if needed. Resolves false when
 * Intercom is blocked or doesn't open in time. The loader reports itself as
 * booted before the messenger itself has downloaded, so only onShow proves
 * that it works.
 */
export function openIntercom(): Promise<boolean> {
  loadIntercom();
  if (failed) return Promise.resolve(false);
  if (isOpen) return Promise.resolve(true);
  if (pending) return pending;

  pending = new Promise<boolean>((resolve) => {
    const done = (open: boolean) => {
      window.clearTimeout(timer);
      listeners.delete(done);
      resolve(open);
    };
    const timer = window.setTimeout(() => done(false), OPEN_TIMEOUT_MS);
    listeners.add(done);
    try {
      window.Intercom?.("show");
    } catch {
      done(false);
    }
  }).finally(() => {
    pending = null;
  });
  return pending;
}
