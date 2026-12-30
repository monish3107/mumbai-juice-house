import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { site } from '../data/site'
import { images } from '../data/images'
import { Heading } from './fx'

export default function Gallery() {
  const [idx, setIdx] = useState(null)
  const strip = useRef(null), drag = useRef({}), opener = useRef(null), dialog = useRef(null)
  const n = site.gallery.length
  const step = useCallback((d) => setIdx((i) => (i + d + n) % n), [n])
  const close = useCallback(() => setIdx(null), [])
  const isOpen = idx !== null
  useEffect(() => {
    if (!isOpen) return
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') { // keep focus inside the viewer
        const b = [...dialog.current.querySelectorAll('button')], at = b.indexOf(document.activeElement)
        e.preventDefault(); b[(at + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus()
      }
    }
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'; window.__lenis?.stop()
    return () => { removeEventListener('keydown', key); document.body.style.overflow = ''; window.__lenis?.start(); opener.current?.focus() }
  }, [isOpen, close, step])

  const down = (e) => { if (e.pointerType === 'mouse') drag.current = { x: e.clientX, s: strip.current.scrollLeft, on: true, moved: false } }
  const move = (e) => {
    const d = drag.current
    if (!d.on) return
    if (!(e.buttons & 1)) { d.on = false; return }
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 5) d.moved = true
    strip.current.scrollLeft = d.s - dx
  }
  const g = isOpen ? site.gallery[idx] : null
  return (
    <section id="gallery" className="gallery" aria-labelledby="gal-h">
      <div className="wrap"><Heading no="05" id="gal-h" note="Drag sideways on desktop. Select a photo to see it full size.">Around the counter</Heading></div>
      <div className="strip" ref={strip} onPointerDown={down} onPointerMove={move} onPointerUp={() => (drag.current.on = false)}>
        {site.gallery.map((p, i) => (
          <button key={p.src} className="shot" aria-label={`Open photo: ${p.alt}`}
            onClick={(e) => { if (drag.current.moved) { drag.current.moved = false; return } opener.current = e.currentTarget; setIdx(i) }}>
            <motion.img layoutId={`g-${p.src}`} src={images[p.src]} alt={p.alt} width={p.w} height={p.h} loading="lazy" draggable="false" />
          </button>
        ))}
      </div>
      <AnimatePresence>
        {g && (
          <motion.div ref={dialog} className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <button autoFocus className="lb-close" onClick={close} aria-label="Close"><X /></button>
            <button className="lb-prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo"><ChevronLeft /></button>
            <motion.img key={g.src} layoutId={`g-${g.src}`} src={images[g.src]} alt={g.alt} onClick={(e) => e.stopPropagation()} />
            <button className="lb-next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
