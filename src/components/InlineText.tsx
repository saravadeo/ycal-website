import { Fragment } from 'react'
import { Link } from 'react-router-dom'

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

/** Renders text with `[label](url)` links: site paths as router links, others in a new tab. */
export function InlineText({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    const [whole, label, url] = m
    const at = m.index ?? 0
    if (at > last) parts.push(text.slice(last, at))
    parts.push(
      url.startsWith('/') ? (
        <Link key={at} to={url}>
          {label}
        </Link>
      ) : (
        <a key={at} href={url} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ),
    )
    last = at + whole.length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts.map((p, i) => (typeof p === 'string' ? <Fragment key={`t${i}`}>{p}</Fragment> : p))}</>
}
