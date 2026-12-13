import { Link, useLocation } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import Page, { Reveal, Tag } from "../components/Page.jsx";
import { sortedPosts, dateParts } from "../data/misc.js";
import ShareButton from "../components/ShareButton.jsx";

export default function Misc() {
  // Passing the current location tells App to open the post as an overlay on top of this list.
  const location = useLocation();
  return (
    <Page
      eyebrow="Notes & photos"
      title="Misc"
      intro="Conference trips, talks and other experiences along the way."
    >
      {sortedPosts.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">Nothing here yet.</p>
      ) : (
        <ol className="space-y-5">
          {sortedPosts.map((p, i) => {
            const d = dateParts(p.date);
            return (
              <li key={p.slug}>
                <Reveal delay={Math.min(i, 4) * 0.05}>
                  <article className="group relative grid gap-5 rounded-2xl border border-slate-200 bg-white/80 p-5 transition hover:-translate-y-0.5 hover:border-accent-300 hover:shadow-lg hover:shadow-accent-500/5 sm:grid-cols-[72px_1fr_auto] sm:p-6 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-accent-500/50">
                    <time
                      dateTime={p.date}
                      className="flex items-baseline gap-2 font-display sm:flex-col sm:items-center sm:gap-0 sm:pt-1"
                    >
                      <span className="text-sm font-semibold uppercase tracking-widest text-accent-600 dark:text-accent-300">
                        {d.month} {d.day}
                      </span>
                      <span className="text-2xl font-bold text-slate-300 dark:text-slate-600">
                        {d.year}
                      </span>
                    </time>

                    <div className="min-w-0">
                      <h2 className="font-display text-xl font-semibold leading-snug text-slate-900 dark:text-white">
                        {/* The link covers the whole card. */}
                        <Link
                          to={`/misc/${p.slug}`}
                          state={{ backgroundLocation: location }}
                          className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none"
                        >
                          {p.title}
                        </Link>
                      </h2>
                      {p.location && (
                        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                          <MapPin size={14} /> {p.location}
                        </p>
                      )}
                      <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
                        {p.excerpt}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {/* {p.tags?.map((t) => <Tag key={t}>{t}</Tag>)} */}
                        {p.tags?.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                        <ShareButton title={p.title} path={`/misc/${p.slug}`} />
                        <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-accent-600 transition group-hover:gap-2 dark:text-accent-300 sm:ml-0">
                          Read more <ArrowRight size={15} />
                        </span>
                      </div>
                    </div>

                    {p.cover && (
                      <img
                        src={p.cover}
                        alt=""
                        loading="lazy"
                        className="order-first aspect-[16/9] w-full rounded-xl object-cover sm:order-none sm:h-32 sm:w-48 sm:aspect-auto"
                      />
                    )}
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      )}
    </Page>
  );
}
