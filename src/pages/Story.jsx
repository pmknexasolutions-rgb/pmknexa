import { useState } from 'react'
import { articles, company } from '../content'
import { copyToClipboard } from '../components/Ui'
import Library from './Library'

function parseBlocks(content) {
  const lines = content.split('\n').filter(Boolean)
  const blocks = []
  let listType = null
  let listItems = []

  function flushList() {
    if (listItems.length > 0) {
      blocks.push({ type: listType, items: listItems })
      listType = null
      listItems = []
    }
  }

  for (const line of lines) {
    if (/^\d+\.\s+/.test(line)) {
      if (listType !== 'ol') flushList()
      listType = 'ol'
      listItems.push(line.replace(/^\d+\.\s+/, '').replaceAll('**', ''))
      continue
    }
    if (/^-\s+/.test(line)) {
      if (listType !== 'ul') flushList()
      listType = 'ul'
      listItems.push(line.replace(/^-\s+/, '').replaceAll('**', ''))
      continue
    }
    flushList()
    if (line.startsWith('### ')) {
      blocks.push({ type: 'h2', text: line.slice(4) })
    } else {
      blocks.push({ type: 'p', text: line.replaceAll('**', '') })
    }
  }

  flushList()
  return blocks
}

export default function Story({ id }) {
  const [copied, setCopied] = useState(false)
  const a = articles.find(entry => entry.slug === id)
  if (!a) return <Library />

  const blocks = parseBlocks(a.content)
  const isFounder = a.author === company.founder
  const initials = (a.author || 'PMK')
    .split(/\s+/)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  async function handleCopyLink() {
    const base = window.location.href.split('#')[0]
    const ok = await copyToClipboard(`${base}#article/${a.slug}`)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const related = articles
    .filter(post => post !== a)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category))
    .slice(0, 3)

  return (
    <article className="wrap story space">
      <div className="storyCardHead">
        <a className="more" href="#journal" style={{ margin: 0 }}>
          ← All articles
        </a>
        <button type="button" className="shareBtn" onClick={handleCopyLink}>
          {copied ? 'Link copied' : 'Share article'}
        </button>
      </div>

      <div className="label">{a.category}</div>
      <h1>{a.title}</h1>

      <div className="authorRow">
        {isFounder ? (
          <img
            src={company.founderImage}
            alt={a.author}
            className="authorAvatar"
            width="1023"
            height="1537"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="authorMonogram" aria-hidden="true">
            {initials}
          </span>
        )}
        <div>
          <strong>
            {a.author} · {a.authorRole}
          </strong>
          <small>
            {a.date} · {a.readTime}
          </small>
        </div>
      </div>

      <div className="tags">
        {a.tags.map(tag => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      {blocks.map((block, idx) => {
        if (block.type === 'h2') return <h2 key={idx}>{block.text}</h2>
        if (block.type === 'ol') {
          return (
            <ol key={idx}>
              {block.items.map((item, liIdx) => (
                <li key={liIdx}>{item}</li>
              ))}
            </ol>
          )
        }
        if (block.type === 'ul') {
          return (
            <ul key={idx}>
              {block.items.map((item, liIdx) => (
                <li key={liIdx}>{item}</li>
              ))}
            </ul>
          )
        }
        return <p key={idx}>{block.text}</p>
      })}

      <h2>Related reading</h2>
      {related.map(post => (
        <a key={post.slug} className="related" href={'#article/' + post.slug}>
          {post.title} →
        </a>
      ))}
      <a className="more" href="#journal">
        All journal articles →
      </a>
    </article>
  )
}
