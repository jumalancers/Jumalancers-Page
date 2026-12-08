import { PRIVACY_PAGE } from "../data/pages/privacy.js";
import { TERMS_PAGE } from "../data/pages/terms.js";
import { PAGE_UI } from "../data/pages/services.js";
import { useLang } from "../i18n.jsx";
import { PageHero } from "./shared.jsx";

// Páginas legales: aviso de privacidad y términos y condiciones (misma forma de datos).
export default function PrivacyPage({ terminos = false }) {
  const { lang, homeHref } = useLang();
  const c = (terminos ? TERMS_PAGE : PRIVACY_PAGE)[lang];
  return (
    <>
      <PageHero
        crumbs={[{ label: PAGE_UI[lang].home, href: homeHref("") }, { label: c.eyebrow }]}
        eyebrow={c.eyebrow}
        h1={c.h1}
        accent={c.accent}
        intro={c.intro}
      >
        <p className="text-sm text-text-300">{c.updated}</p>
      </PageHero>

      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <div className="card flex max-w-3xl flex-col gap-10 p-6 sm:p-10">
            {c.sections.map((s) => (
              <article key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-text-900 sm:text-2xl">{s.title}</h2>
                {s.list && (
                  <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-base leading-relaxed text-text-500 marker:text-primary-400">
                    {s.list.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                {s.p?.map((t) => (
                  <p key={t} className="mt-4 text-base leading-relaxed text-text-500 text-pretty">
                    {t}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
