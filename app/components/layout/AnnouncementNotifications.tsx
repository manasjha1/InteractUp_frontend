import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bell, X } from "lucide-react";
import { getAnnouncements, type Announcement } from "~/lib/firebase";

export function AnnouncementNotifications() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let active = true;
    void getAnnouncements()
      .then((items) => {
        if (active) setAnnouncements(items);
      })
      .catch((caughtError: unknown) => {
        if (active) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Announcements could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="pointer-events-auto relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Announcements${announcements.length ? ` (${announcements.length})` : ""}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((current) => !current)}
        className="relative grid size-10 place-items-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#a574f4]"
      >
        <Bell size={18} aria-hidden="true" />
        {announcements.length > 0 && (
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 size-2 rounded-full bg-[#ff5230]"
          />
        )}
      </button>

      {open && (
        <section
          role="dialog"
          aria-label="Recent announcements"
          className="absolute right-0 top-[calc(100%+0.75rem)] z-100 w-[min(90vw,24rem)] overflow-hidden rounded-2xl border border-black/10 bg-white text-black shadow-[0_18px_55px_rgba(0,0,0,0.2)]"
        >
          <header className="flex items-center justify-between border-b border-black/10 px-4 py-3">
            <div>
              <p className="m-0 text-sm font-semibold">Announcements</p>
              <p className="m-0 mt-0.5 text-xs text-black/55">
                Competitions, events, and opportunities
              </p>
            </div>
            <button
              type="button"
              aria-label="Close announcements"
              onClick={() => setOpen(false)}
              className="grid size-8 place-items-center rounded-full text-black/60 hover:bg-black/5 hover:text-black"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </header>

          {error ? (
            <p className="m-0 px-4 py-5 text-sm text-red-700" role="alert">
              {error}
            </p>
          ) : loading ? (
            <p className="m-0 px-4 py-5 text-sm text-black/60" role="status">
              Loading announcements…
            </p>
          ) : announcements.length === 0 ? (
            <p className="m-0 px-4 py-5 text-sm text-black/60">
              No announcements yet.
            </p>
          ) : (
            <ul className="m-0 max-h-[min(60vh,24rem)] list-none overflow-y-auto p-0">
              {announcements.slice(0, 5).map((announcement) => (
                <li key={announcement.id}>
                  <a
                    href={`/announcements/${encodeURIComponent(announcement.slug)}`}
                    onClick={() => setOpen(false)}
                    className="flex items-start justify-between gap-3 border-b border-black/5 px-4 py-3.5 text-inherit no-underline transition-colors last:border-b-0 hover:bg-black/[0.035] focus-visible:bg-black/[0.035] focus-visible:outline-none"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">
                        {announcement.title}
                      </span>
                      <span className="mt-1 block text-xs capitalize text-black/55">
                        {announcement.status}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      className="mt-0.5 shrink-0 text-[#ff5230]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}

          <a
            href="/announcements"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between border-t border-black/10 px-4 py-3 text-xs font-semibold text-black no-underline hover:text-[#ff5230]"
          >
            View all announcements
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </section>
      )}
    </div>
  );
}
