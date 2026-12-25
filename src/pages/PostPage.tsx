import type { Post, PostBlock } from '../content/types'
import { blogPosts } from '../content/site'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import AuditBand from '../components/AuditBand'

function group(blocks: PostBlock[]) {
  const out: (PostBlock | { type: 'ul'; items: string[] })[] = []
  for (const b of blocks) {
    const last = out[out.length - 1]
    if (b.type === 'li') {
      if (last && last.type === 'ul' && 'items' in last) last.items.push(b.text)
      else out.push({ type: 'ul', items: [b.text] })
    } else out.push(b)
  }
  return out
}

export default function PostPage({ post }: { post: Post }) {
  const card = blogPosts.find((b) => b.href === post.path)
  const related = blogPosts.filter((b) => b.href !== post.path).slice(0, 3)
  return (
    <>
      <PageHero title={post.title} crumbs={[{ label: 'Blog' }, { label: post.title }]} cta={false} />
      <div className="section">
        <div className="container post__grid">
          <article className="prose">
            {card && <img className="post__img" src={card.image} alt={card.alt} width={1200} height={860} />}
            {group(post.blocks).map((b, i) => {
              if ('items' in b) return <ul key={i}>{b.items.map((li) => <li key={li}>{li}</li>)}</ul>
              if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>
              if (b.type === 'h3' || b.type === 'h4') return <h3 key={i}>{b.text}</h3>
              return <p key={i}>{b.text}</p>
            })}
          </article>
          <aside className="post__aside" aria-labelledby="post-form-title">
            <div className="post__form">
              <h2 id="post-form-title" className="h3">Envoyez-nous un message</h2>
              <ContactForm variant="article" page={post.path} />
            </div>
          </aside>
        </div>
      </div>
      <section className="section section--tint blog" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title" className="h2">Articles similaires</h2>
          <ul className="blog__list">
            {related.map((b) => (
              <li key={b.href}>
                <a href={b.href}>
                  <img src={b.image} alt={b.alt} width={370} height={265} loading="lazy" decoding="async" />
                  <h3>{b.title}</h3>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <AuditBand />
    </>
  )
}
