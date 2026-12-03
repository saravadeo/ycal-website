import { Link } from 'react-router-dom'
import { GUIDES } from '../content/guides'

export function Guides() {
  return (
    <div className="legal-page guide-page">
      <h1>Guides</h1>
      <p>
        Practical help for using your Yahoo calendar on an Android phone or iPhone, including the free ways
        that don't need YCal.
      </p>
      <ul className="guide-list">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link to={`/guides/${g.slug}`}>{g.title}</Link>
            <span>{g.summary}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
