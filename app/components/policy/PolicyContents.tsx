import { useEffect, useRef, useState } from "react";

export interface ContentsEntry {
  id: string;
  title: string;
}

/** Tracks the section being read: the last one whose top has passed the header. */
function useActiveSection(entries: ContentsEntry[]) {
  const [active, setActive] = useState<string>();
  const ids = entries.map(({ id }) => id).join(" ");

  useEffect(() => {
    const sections = ids.split(" ").map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    let frame = 0;
    const update = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const current = atEnd ? sections[sections.length - 1] : sections.filter((el) => el.getBoundingClientRect().top <= 140).pop();
      setActive(current?.id);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}

const PolicyContents = ({ entries }: { entries: ContentsEntry[] }) => {
  const active = useActiveSection(entries);
  const sidebar = useRef<HTMLElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);

  // Keep the active entry visible when the list is taller than the window.
  useEffect(() => {
    const nav = sidebar.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!nav || !link) return;
    const top = link.offsetTop;
    if (top < nav.scrollTop || top + link.offsetHeight > nav.scrollTop + nav.clientHeight) {
      nav.scrollTop = top - nav.clientHeight / 3;
    }
  }, [active]);

  const list = (onSelect?: () => void) => (
    <ol className="space-y-1 text-sm leading-snug">
      {entries.map(({ id, title }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={onSelect}
            aria-current={id === active ? "location" : undefined}
            className={`block border-l-2 py-1.5 pl-3 transition-colors lg:py-1 ${
              id === active ? "border-primary font-medium text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {title}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details ref={mobile} className="no-print border border-border bg-card lg:hidden">
        <summary className="cursor-pointer px-4 py-3 font-semibold">Contents</summary>
        <nav aria-label="Contents" className="border-t border-border px-4 py-3">
          {list(() => mobile.current?.removeAttribute("open"))}
        </nav>
      </details>
      <nav
        ref={sidebar}
        aria-label="Contents"
        className="no-print sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto border-t-2 border-foreground pb-2 pr-2 pt-4 lg:block"
      >
        <p className="mb-3 text-sm font-semibold">Contents</p>
        {list()}
      </nav>
    </>
  );
};

export default PolicyContents;
