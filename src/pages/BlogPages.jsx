import { ArrowRight, CalendarDays } from "lucide-react";
import Reveal from "../components/Reveal.jsx";
import { POSTS, BLOG_UI, blogCover } from "../data/blog/posts.js";
import { SERVICES, PAGE_UI } from "../data/pages/services.js";
import { useLang } from "../i18n.jsx";
import { PageHero, CheckList, PageFaq } from "./shared.jsx";

const fmtDate = (iso, lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "es" ? "es-MX" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

function PostCard({ post }) {
  const { lang, pageHref } = useLang();
  const b = BLOG_UI[lang];
  const c = post[lang];
  return (
    <a
      href={pageHref(`post-${post.id}`)}
      className="group card flex h-full flex-col overflow-hidden transition hover:border-primary-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
    >
      <div className="aspect-[1200/630] overflow-hidden border-b border-white/[0.08]">
        <img
          src={blogCover(post.id, lang)}
          alt=""
          width="1200"
          height="630"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
      <time dateTime={post.date} className="inline-flex items-center gap-1.5 text-xs text-text-500">
        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
        {fmtDate(post.date, lang)}
      </time>
      <h2 className="mt-3 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-text-900 text-balance sm:text-2xl">{c.title}</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-text-500 text-pretty">{c.excerpt}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary-300">
        {b.read}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
      </div>
    </a>
  );
}

export function BlogIndex() {
  const { lang, homeHref } = useLang();
  const b = BLOG_UI[lang];
  const ui = PAGE_UI[lang];
  const posts = [...POSTS].sort((a, z) => z.date.localeCompare(a.date));
  return (
    <>
      <PageHero
        crumbs={[{ label: ui.home, href: homeHref("") }, { label: b.eyebrow }]}
        eyebrow={b.eyebrow}
        h1={b.h1}
        accent={b.accent}
        intro={b.intro}
      />
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {posts.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 60}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

// Enlaces dentro del texto: [texto](@clave-de-página), [texto](@quote) o [texto](https://…).
const LINK_RE = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const LINK_CLS = "font-medium text-primary-300 underline decoration-primary-300/40 underline-offset-4 transition hover:decoration-primary-300";

function Rich({ text }) {
  const { pageHref, homeHref } = useLang();
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK_RE)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, target] = m;
    const external = /^https?:/.test(target);
    const href = external ? target : target === "@quote" ? homeHref("#quote") : pageHref(target.slice(1));
    out.push(
      <a key={m.index} href={href} className={LINK_CLS} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
        {label}
      </a>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ b }) {
  const { lang, pageHref } = useLang();
  if (b.h2)
    return <h2 className="mt-12 font-display text-2xl font-semibold tracking-[-0.03em] text-text-900 text-balance sm:text-3xl">{b.h2}</h2>;
  if (b.h3) return <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.02em] text-text-900 text-balance">{b.h3}</h3>;
  if (b.p)
    return (
      <p className="mt-5 text-base leading-[1.75] text-text-500 text-pretty sm:text-[17px]">
        <Rich text={b.p} />
      </p>
    );
  if (b.table)
    return (
      <div className="card mt-6 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="border-b border-white/10">
              {b.table.head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-display font-semibold text-text-900">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.table.rows.map((row, i) => (
              <tr key={i} className="border-b border-white/[0.06] last:border-0">
                {row.map((cell, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="px-4 py-3 align-top font-medium text-text-700">{cell}</th>
                  ) : (
                    <td key={j} className="px-4 py-3 align-top text-text-500">{cell}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  if (b.faq)
    return (
      <div className="mt-12">
        <PageFaq title={BLOG_UI[lang].faqTitle} items={b.faq} />
      </div>
    );
  if (b.ul)
    return (
      <div className="mt-6">
        <CheckList items={b.ul.map((t) => <Rich key={t} text={t} />)} />
      </div>
    );
  if (b.cta) {
    const s = SERVICES[b.cta][lang];
    return (
      <a
        href={pageHref(b.cta)}
        className="group card mt-12 flex flex-col gap-2 p-6 transition hover:border-primary-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 sm:p-7"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-300">{BLOG_UI[lang].serviceLink}</span>
        <span className="font-display text-xl font-semibold tracking-tight text-text-900">
          {s.h1} {s.accent}
        </span>
        <span className="text-[15px] leading-relaxed text-text-500">{s.metaDesc}</span>
        <ArrowRight className="mt-1 h-4 w-4 text-primary-300 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
    );
  }
  return null;
}

export function BlogPost({ id }) {
  const { lang, homeHref, pageHref } = useLang();
  const b = BLOG_UI[lang];
  const ui = PAGE_UI[lang];
  const post = POSTS.find((p) => p.id === id);
  const c = post[lang];
  const others = POSTS.filter((p) => p.id !== id).slice(0, 2);

  return (
    <>
      <article>
        <section className="relative isolate overflow-hidden pt-28 pb-6 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] max-w-[140vw] -translate-x-1/2 -translate-y-1/3 rounded-full glow-orb text-primary-500/10"
          />
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              <nav aria-label="Breadcrumb" className="text-sm text-text-500">
                <a href={homeHref("")} className="transition hover:text-primary-300">
                  {ui.home}
                </a>
                <span className="mx-1.5 text-text-500/60">/</span>
                <a href={pageHref("blog")} className="transition hover:text-primary-300">
                  {b.eyebrow}
                </a>
              </nav>
              <h1 className="mt-8 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-text-900 text-balance sm:text-5xl">
                {c.title}
              </h1>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-text-500">
                <span>{b.by}</span>
                <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
                <time dateTime={post.date}>
                  {b.published} {fmtDate(post.date, lang)}
                </time>
              </p>
              <div className="card mt-8 overflow-hidden">
                <img
                  src={blogCover(post.id, lang)}
                  alt={c.title}
                  width="1200"
                  height="630"
                  fetchPriority="high"
                  decoding="async"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="pb-16 sm:pb-20">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              {c.body.map((blk, i) => (
                <Block key={i} b={blk} />
              ))}
            </div>
          </div>
        </section>
      </article>

      <section className="pb-16 sm:pb-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            {others.length > 0 && (
              <>
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-text-900">{b.more}</h2>
                  <a href={pageHref("blog")} className="text-sm font-semibold text-primary-300 transition hover:text-primary-200">
                    {b.back} →
                  </a>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {others.map((p) => (
                    <li key={p.id}>
                      <PostCard post={p} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
