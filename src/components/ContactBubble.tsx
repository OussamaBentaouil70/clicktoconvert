import { useEffect, useId, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { contact } from '../content/site'
import Icon from './Icon'

// Replaces the Chaty widget of the WordPress site: same two channels, same numbers.
export default function ContactBubble() {
  const [open, setOpen] = useState(false)
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  // On Contact and Merci the page itself already offers every channel.
  const hidden = ['/contact/', '/merci/'].includes(useLocation().pathname)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  if (hidden) return null

  return (
    <div ref={ref} className="bubble" data-open={open}>
      <ul id={id} className="bubble__menu" hidden={!open}>
        <li>
          <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={20} /> WhatsApp
          </a>
        </li>
        <li>
          <a href={contact.bubblePhoneHref}>
            <Icon name="phone" size={20} /> {contact.bubblePhone}
          </a>
        </li>
      </ul>
      <button type="button" className="bubble__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        <span className="bubble__label">Contactez-nous</span>
        <span className="bubble__icon"><Icon name={open ? 'close' : 'chat'} size={24} /></span>
      </button>
    </div>
  )
}
