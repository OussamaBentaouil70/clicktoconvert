import type { ReactNode } from 'react'
import PageHero from './PageHero'

export type LegalSection = { id?: string; title: string; body: ReactNode }

/** A placeholder the owner must fill in before going live. Rendered highlighted so it cannot be missed. */
export function Todo({ children }: { children: ReactNode }) {
  return <mark className="todo">[À compléter : {children}]</mark>
}

export default function LegalPage({ title, updated, intro, sections, crumb }: { title: string; updated: string; intro: ReactNode; sections: LegalSection[]; crumb: string }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: crumb }]} cta={false} lead={`Dernière mise à jour : ${updated}`} />
      <div className="section">
        <div className="container legal__grid">
          <nav className="legal__toc" aria-label="Sommaire">
            <p>Sommaire</p>
            <ol>
              {sections.map((s, i) => (
                <li key={s.title}><a href={`#${s.id ?? `s${i + 1}`}`}>{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="prose">
            <div className="legal__intro">{intro}</div>
            {sections.map((s, i) => (
              <section key={s.title} id={s.id ?? `s${i + 1}`} aria-labelledby={`${s.id ?? `s${i + 1}`}-t`}>
                <h2 id={`${s.id ?? `s${i + 1}`}-t`}>{i + 1}. {s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
