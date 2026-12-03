import { Link, Navigate, useParams } from 'react-router-dom'
import { StoreButtons } from '../components/StoreButtons'
import { InlineText } from '../components/InlineText'
import { GUIDES, GUIDES_UPDATED, findGuide } from '../content/guides'

export function Guide() {
  const { slug } = useParams()
  const guide = findGuide(slug)
  if (!guide) return <Navigate to="/guides" replace />

  const others = GUIDES.filter((g) => g.slug !== guide.slug)

  return (
    <article className="legal-page guide-page">
      <p className="guide-crumb">
        <Link to="/guides">Guides</Link>
      </p>
      <h1>{guide.title}</h1>
      <p className="updated">Updated {GUIDES_UPDATED}</p>
      {guide.intro.map((p) => (
        <p key={p}>
          <InlineText text={p} />
        </p>
      ))}

      {guide.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paras?.map((p) => (
            <p key={p}>
              <InlineText text={p} />
            </p>
          ))}
          {s.steps ? (
            <ol>
              {s.steps.map((t) => (
                <li key={t}>
                  <InlineText text={t} />
                </li>
              ))}
            </ol>
          ) : null}
          {s.bullets ? (
            <ul>
              {s.bullets.map((t) => (
                <li key={t}>
                  <InlineText text={t} />
                </li>
              ))}
            </ul>
          ) : null}
          {s.cta ? <StoreButtons placement={`guide_${guide.slug}`} /> : null}
        </section>
      ))}

      {guide.faq?.length ? (
        <section>
          <h2>Questions</h2>
          {guide.faq.map((f) => (
            <div key={f.q}>
              <h3 className="guide-q">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </section>
      ) : null}

      <p className="guide-note">
        YCal is an independent app. It is not made by, affiliated with or endorsed by Yahoo Inc. Yahoo is a
        trademark of Yahoo Inc. or its affiliates and is used here only to describe compatibility. Steps for
        other companies' apps and settings can change; check their help pages if a menu looks different.
      </p>

      <section>
        <h2>More guides</h2>
        <ul>
          {others.map((g) => (
            <li key={g.slug}>
              <Link to={`/guides/${g.slug}`}>{g.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
