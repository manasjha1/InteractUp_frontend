import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { Navbar } from "~/components/layout/Navbar";
import { useFirebaseAuth } from "~/lib/useFirebaseAuth";
import {
  announcementStatusLabels,
  getAnnouncement,
  type Announcement,
} from "~/lib/firebase";
import { InkButton } from "~/components/ui/InkButton";

function getSoftSkillItems(value: string) {
  return value
    .split(/\s+-\s+|\r?\n/)
    .map((skill) => skill.replace(/^\s*[-•]\s*/, "").trim())
    .filter(Boolean);
}

export function meta() {
  return [{ title: "Announcement — InteractUp" }];
}

export default function AnnouncementDetailPage() {
  const { slug } = useParams();
  const { user, loading: authLoading } = useFirebaseAuth();
  const navigate = useNavigate();
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      const path = `/announcements/${encodeURIComponent(slug ?? "")}`;
      navigate(`/login?redirect=${encodeURIComponent(path)}`, {
        replace: true,
      });
      return;
    }
    if (!slug) {
      setError("Announcement not found.");
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);
    void getAnnouncement(slug)
      .then((item) => {
        if (active) setAnnouncement(item);
      })
      .catch((caughtError: unknown) => {
        if (active) {
          setError(
            caughtError instanceof Error
              ? caughtError.message
              : "Announcement could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [authLoading, navigate, slug, user]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-5 pb-20 pt-28 text-black sm:px-8">
        <article className="mx-auto max-w-3xl">
          <a
            href="/announcements"
            className="inline-flex items-center gap-2 text-sm text-black/60 no-underline transition-colors hover:text-black"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All announcements
          </a>

          {authLoading || !user || loading ? (
            <p role="status" className="mt-10 text-sm text-black/60">
              {authLoading || !user ? "Checking your account…" : "Loading announcement…"}
            </p>
          ) : error ? (
            <div className="mt-10 rounded-3xl border p-4 md:p-8">
              <h1 className="m-0 text-2xl font-semibold">Announcement unavailable</h1>
              <p role="alert" className="mb-0 mt-3 text-sm text-red-700">{error}</p>
            </div>
          ) : announcement ? (
            <div className="mt-8 rounded-[28px] p-6 sm:p-10">
              <span className="inline-flex rounded-full px-3 py-1 font-mono-nc font-medium text-[10px] uppercase tracking-widest text-red-500">
                {announcementStatusLabels[announcement.status]}
              </span>
              <h1 className="mb-0 mt-5 text-2xl md:text-4xl font-medium tracking-tighter">
                {announcement.title}
              </h1>
              <section className="mt-6" aria-labelledby="announcement-details-title">
                <h2 id="announcement-details-title" className="m-0 text-sm font-medium capitalize tracking-wide">
                  Details
                </h2>
                <p className="mb-0 mt-2 whitespace-pre-wrap text-base leading-relaxed text-black/70">
                  {announcement.details}
                </p>
              </section>
              {announcement.softSkillFocus && (
                <section className="mt-7 rounded-2xl flex-1" aria-labelledby="announcement-focus-title">
                  <h2 id="announcement-focus-title" className="m-0 text-sm font-medium tracking-wide">
                    Soft skill focus
                  </h2>
                  <ul className="mb-0 mt-3 grid grid-cols-1 gap-2 p-0 text-sm leading-relaxed text-black/70">
                    {getSoftSkillItems(announcement.softSkillFocus).map((skill, index) => (
                      <li
                        key={`${skill}-${index}`}
                        className="flex min-w-0 items-center gap-2 rounded-xl  px-3 py-2 whitespace-nowrap"
                      >
                        <span
                          aria-hidden="true"
                          className="size-1.5 shrink-0 rounded-full bg-[#2d2625]"
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {announcement.actionLabel && announcement.actionUrl && (
                <InkButton
                  href={announcement.actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-black px-6 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#ff5230]"
                >
                  {announcement.actionLabel}
                </InkButton>
              )}
            </div>
          ) : null}
        </article>
      </main>
    </>
  );
}
