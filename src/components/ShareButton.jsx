import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Link2, Share2 } from 'lucide-react'
import { FaLinkedin, FaWhatsapp, FaXTwitter, FaFacebook } from 'react-icons/fa6'
import { SITE_URL } from '../seo.js'

// Share menu for a post: WhatsApp, X, LinkedIn, Facebook and copy link.
// On phones that support it, the system share sheet opens instead.
export default function ShareButton({ title, path, className = '' }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef(null)
  const url = `${SITE_URL}${path.endsWith('/') ? path : `${path}/`}`
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)

  const targets = [
    { label: 'WhatsApp', Icon: FaWhatsapp, color: 'text-[#25D366]', href: `https://wa.me/?text=${t}%20${u}` },
    { label: 'X (Twitter)', Icon: FaXTwitter, color: 'text-slate-900 dark:text-white', href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { label: 'LinkedIn', Icon: FaLinkedin, color: 'text-[#0A66C2]', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { label: 'Facebook', Icon: FaFacebook, color: 'text-[#1877F2]', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ]

  useEffect(() => {
    if (!open) return
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [open])

  const onClick = async (e) => {
    // Keep the click from opening the post when the button sits on a clickable card.
    e.preventDefault()
    e.stopPropagation()
    const touch = matchMedia('(pointer: coarse)').matches
    if (touch && navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        // Cancelled or unsupported: fall back to the menu.
      }
    }
    setOpen((o) => !o)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
        setOpen(false)
      }, 1200)
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  return (
    <div ref={ref} className={`relative z-10 ${className}`} onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={onClick}
        aria-label={`Share “${title}”`}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-sm font-medium text-slate-600 transition hover:border-accent-400 hover:text-accent-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-accent-400 dark:hover:text-accent-300"
      >
        <Share2 size={14} /> Share
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.12 }}
            className="absolute left-0 top-full z-20 mt-2 w-48 origin-top-left rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900"
          >
            {targets.map(({ label, Icon, color, href }) => (
              <a
                key={label}
                role="menuitem"
                href={href}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Icon size={16} className={color} /> {label}
              </a>
            ))}
            <button
              type="button"
              role="menuitem"
              onClick={copy}
              className="flex w-full items-center gap-2.5 rounded-lg border-t border-slate-100 px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {copied ? <Check size={16} className="text-emerald-500" /> : <Link2 size={16} className="text-slate-500" />}
              {copied ? 'Link copied' : 'Copy link'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
