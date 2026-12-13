import { Fragment, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, X } from 'lucide-react'
import Page, { Tag } from '../components/Page.jsx'
import Lightbox from '../components/Lightbox.jsx'
import NotFound from './NotFound.jsx'
import { sortedPosts, formatDate } from '../data/misc.js'
import ShareButton from '../components/ShareButton.jsx'

// Turns **bold** and [text](url) inside a paragraph string into elements.
function Inline({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/)
    if (bold) return <strong key={i} className="font-semibold text-slate-900 dark:text-white">{bold[1]}</strong>
    const link = part.match(/^\[(.+)\]\((.+)\)$/)
    if (link) {
      const external = /^https?:/.test(link[2])
      return (
        <a
          key={i}
          href={link[2]}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="font-medium text-accent-600 underline decoration-accent-300 underline-offset-2 hover:decoration-accent-600 dark:text-accent-300 dark:decoration-accent-500/50"
        >
          {link[1]}
        </a>
      )
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

function Photo({ src, caption, onOpen, className = '', imgClass = 'h-full w-full object-cover' }) {
  return (
    <button type="button" onClick={onOpen} className={`group block w-full overflow-hidden rounded-xl ${className}`} aria-label={caption ? `Open photo: ${caption}` : 'Open photo'}>
      <img src={src} alt={caption ?? ''} loading="lazy" className={`${imgClass} transition duration-500 group-hover:scale-[1.03]`} />
    </button>
  )
}

// The post itself: header, cover, body blocks, older/newer links and the photo viewer.
// Shared by the full page (direct link) and the overlay (clicked from /misc).
function PostArticle({ post, index, linkState, replace = false }) {
  const [viewer, setViewer] = useState(null)
  const newer = sortedPosts[index - 1]
  const older = sortedPosts[index + 1]
  // Every photo in the post, in order, so the lightbox can step through all of them.
  const photos = post.body.flatMap((b) => (b.image ? [b.image] : b.gallery ?? []))
  const open = (src, caption) => setViewer({ index: photos.indexOf(src), caption: caption ?? post.title })
  const navProps = { state: linkState, replace }

  return (
    <>
      <header>
        <h1 className="pr-10 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">{post.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={15} /> <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          {post.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} /> {post.location}
              <ShareButton title={post.title} path={`/misc/${post.slug}`} />
            </span>
          )}
        </div>
        {post.tags?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        )}
      </header>

      {post.cover && !photos.includes(post.cover) && (
        <img src={post.cover} alt="" className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover shadow-sm" />
      )}

      <div className="mt-8 space-y-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
        {post.body.map((b, i) => {
          if (typeof b === 'string') return <p key={i}><Inline text={b} /></p>
          if (b.heading) return <h2 key={i} className="pt-4 font-display text-2xl font-semibold text-slate-900 dark:text-white">{b.heading}</h2>
          if (b.quote)
            return (
              <blockquote key={i} className="border-l-4 border-accent-400 pl-5 italic text-slate-600 dark:border-accent-500 dark:text-slate-400">
                <Inline text={b.quote} />
              </blockquote>
            )
          if (b.image)
            return (
              <figure key={i}>
                <Photo src={b.image} caption={b.caption} onOpen={() => open(b.image, b.caption)} className="bg-slate-100 shadow-sm dark:bg-slate-900" imgClass="mx-auto max-h-[70vh] w-auto object-contain" />
                {b.caption && <figcaption className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">{b.caption}</figcaption>}
              </figure>
            )
          if (b.gallery)
            return (
              <figure key={i}>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {b.gallery.map((src) => (
                    <Photo key={src} src={src} onOpen={() => open(src, b.caption)} className="aspect-square" />
                  ))}
                </div>
                {b.caption && <figcaption className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400">{b.caption}</figcaption>}
              </figure>
            )
          return null
        })}
      </div>

      {(newer || older) && (
        <nav className="mt-16 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-slate-800" aria-label="More posts">
          {older ? (
            <Link to={`/misc/${older.slug}`} {...navProps} className="group rounded-xl p-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/60">
              <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-slate-400"><ArrowLeft size={13} /> Older</span>
              <span className="mt-1 block font-display font-semibold text-slate-900 group-hover:text-accent-600 dark:text-white dark:group-hover:text-accent-300">{older.title}</span>
            </Link>
          ) : <span />}
          {newer && (
            <Link to={`/misc/${newer.slug}`} {...navProps} className="group rounded-xl p-3 text-right transition hover:bg-slate-50 dark:hover:bg-slate-800/60">
              <span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-widest text-slate-400">Newer <ArrowRight size={13} /></span>
              <span className="mt-1 block font-display font-semibold text-slate-900 group-hover:text-accent-600 dark:text-white dark:group-hover:text-accent-300">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}

      <Lightbox
        images={photos}
        index={viewer?.index ?? null}
        caption={viewer?.caption}
        onChange={(i) => setViewer((v) => ({ ...v, index: i }))}
        onClose={() => setViewer(null)}
      />
    </>
  )
}

const findPost = (slug) => sortedPosts.findIndex((p) => p.slug === slug)

// Full page, used when someone opens /misc/<slug>/ directly or from search.
export default function MiscPost() {
  const { slug } = useParams()
  const index = findPost(slug)
  if (index === -1) return <NotFound />

  return (
    <Page>
      <article className="mx-auto max-w-3xl">
        <Link to="/misc" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:gap-2.5 hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-300">
          <ArrowLeft size={15} /> All posts
        </Link>
        <PostArticle key={slug} post={sortedPosts[index]} index={index} />
      </article>
    </Page>
  )
}

// Overlay, used when a post is clicked on /misc. The URL still changes to /misc/<slug>/,
// so the link can be shared, and Back or Esc closes it.
export function MiscPostModal() {
  const { slug } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const panel = useRef(null)
  const index = findPost(slug)
  const close = () => navigate(-1)

  useEffect(() => {
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      // Leave Esc to the photo viewer when it is open.
      if (e.key === 'Escape' && !document.querySelector('[data-lightbox]')) close()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  // Moving to an older/newer post: start at the top and keep focus in the overlay.
  useEffect(() => {
    panel.current?.scrollTo(0, 0)
    panel.current?.focus()
  }, [slug])

  if (index === -1) return null
  const post = sortedPosts[index]

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      onClick={close}
    >
      <div ref={panel} tabIndex={-1} className="h-full overflow-y-auto px-3 py-6 outline-none sm:px-6 sm:py-12">
        <motion.article
          role="dialog"
          aria-modal="true"
          aria-label={post.title}
          className="relative mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-10 dark:border-slate-800 dark:bg-slate-900"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <X size={18} />
          </button>
          <PostArticle key={slug} post={post} index={index} linkState={location.state} replace />
        </motion.article>
      </div>
    </motion.div>,
    document.body,
  )
}
