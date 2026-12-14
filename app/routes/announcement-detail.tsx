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
      <main className="min-h-screen bg-[#efefed] px-5 pb-20 pt-28 text-black sm:px-8">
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
            <div className="mt-10 rounded-3xl border border-black/10 bg-white p-8">
              <h1 className="m-0 text-2xl font-semibold">Announcement unavailable</h1>
              <p role="alert" className="mb-0 mt-3 text-sm text-red-700">{error}</p>
            </div>
          ) : announcement ? (
            <div className="mt-8 rounded-[28px] border border-black/10 bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)] sm:p-10">
              <span className="inline-flex rounded-full bg-[#a574f4]/10 px-3 py-1 font-mono-nc text-[10px] uppercase tracking-widest text-[#7b4bd0]">
                {announcementStatusLabels[announcement.status]}
              </span>
              <h1 className="mb-0 mt-5 text-4xl font-semibold tracking-tighter sm:text-5xl">
                {announcement.title}
              </h1>
              <section className="mt-8" aria-labelledby="announcement-details-title">
                <h2 id="announcement-details-title" className="m-0 text-sm font-semibold uppercase tracking-wide">
                  Details
                </h2>
                <p className="mb-0 mt-3 whitespace-pre-wrap text-base leading-relaxed text-black/70">
                  {announcement.details}
                </p>
              </section>
              {announcement.softSkillFocus && (
                <section className="mt-7 rounded-2xl bg-[#efefed] p-5" aria-labelledby="announcement-focus-title">
                  <h2 id="announcement-focus-title" className="m-0 text-sm font-semibold uppercase tracking-wide">
                    Soft skill focus
                  </h2>
                  <p className="mb-0 mt-2 text-sm leading-relaxed text-black/70">
                    {announcement.softSkillFocus}
                  </p>
                </section>
              )}
              {announcement.actionLabel && announcement.actionUrl && (
                <a
                  href={announcement.actionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-black px-6 text-sm font-semibold text-white no-underline transition-colors hover:bg-[#ff5230]"
                >
                  {announcement.actionLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          ) : null}
        </article>
      </main>
    </>
  );
}
