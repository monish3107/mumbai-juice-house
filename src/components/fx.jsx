import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { images } from '../data/images'

export function useSmoothScroll() {
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const lenis = new Lenis({ autoRaf: true, anchors: true })
    window.__lenis = lenis
    return () => { lenis.destroy(); delete window.__lenis }
  }, [reduce])
}

export function Preloader() {
  const reduce = useReducedMotion()
  const [on, setOn] = useState(true)
  useEffect(() => { const t = setTimeout(() => setOn(false), 1300); return () => clearTimeout(t) }, [])
  if (reduce) return null
  return (
    <AnimatePresence>
      {on && (
        <motion.div aria-hidden className="preloader" exit={{ y: '-105%' }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
          <div className="glass"><div className="glass-fill" /></div>
          <img src={images.logo} alt="" width="220" />
          <svg className="pre-wave" viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 0H1440V30C1200 90 960 0 720 40S240 80 0 30Z" /></svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Cursor() {
  const reduce = useReducedMotion()
  const [fine, setFine] = useState(false)
  const [big, setBig] = useState(false)
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const tx = useSpring(x, { stiffness: 180, damping: 22 }), ty = useSpring(y, { stiffness: 180, damping: 22 })
  useEffect(() => { setFine(matchMedia('(pointer: fine)').matches) }, [])
  const on = fine && !reduce
  useEffect(() => {
    if (!on) return
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); setBig(!!e.target.closest?.('a,button')) }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [on, x, y])
  if (!on) return null
  // The system cursor stays visible; the drop follows it.
  return (
    <>
      <motion.div aria-hidden className="cursor-trail" style={{ x: tx, y: ty }} />
      <motion.div aria-hidden className={`cursor-drop ${big ? 'is-big' : ''}`} style={{ x, y }} />
    </>
  )
}

export function Splash({ as: Tag = 'a', className = '', children, ...props }) {
  const ref = useRef(null)
  const down = (e) => {
    const r = ref.current.getBoundingClientRect()
    const s = document.createElement('span')
    s.className = 'ripple'
    s.style.left = `${e.clientX - r.left}px`
    s.style.top = `${e.clientY - r.top}px`
    ref.current.appendChild(s)
    setTimeout(() => s.remove(), 700)
  }
  return <Tag ref={ref} onPointerDown={down} className={`btn ${className}`} {...props}>{children}</Tag>
}

export function Bubbles({ n = 14 }) {
  return (
    <div aria-hidden className="bubbles">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} style={{ left: `${(i * 37 + 5) % 100}%`, width: 6 + (i % 5) * 4, height: 6 + (i % 5) * 4, animationDuration: `${9 + (i % 6) * 2}s`, animationDelay: `${-i * 1.7}s` }} />
      ))}
    </div>
  )
}

// inherit: take the reveal from an animated parent instead of observing itself
export function Heading({ no, id, children, note, inherit }) {
  const hide = { opacity: 0, filter: 'blur(14px)', y: 12 }, show = { opacity: 1, filter: 'blur(0px)', y: 0 }
  const reveal = inherit ? { variants: { hide, show } } : { initial: hide, whileInView: show, viewport: { once: true } }
  return (
    <div className="heading">
      <span aria-hidden className="bignum">{no}</span>
      <motion.h2 id={id} {...reveal} transition={{ duration: 0.8 }}>{children}</motion.h2>
      {note && <p>{note}</p>}
    </div>
  )
}

export function Wave({ fill, flip }) {
  return (
    <svg aria-hidden className="wave" style={{ transform: flip ? 'scaleX(-1)' : undefined }} viewBox="0 0 1440 70" preserveAspectRatio="none">
      <path fill={fill} d="M0 40C180 0 360 70 600 45S1020 0 1200 30s200 20 240 10V71H0Z" />
    </svg>
  )
}
