import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { site } from '../data/site'
import { images } from '../data/images'
import { Splash } from './fx'

const links = [['home', 'Home'], ['menu', 'Menu'], ['about', 'About'], ['gallery', 'Gallery'], ['find', 'Find us']]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      setSolid(scrollY > 30)
      let cur = 'home'
      for (const [id] of links) if (document.getElementById(id)?.getBoundingClientRect().top < innerHeight * 0.4) cur = id
      setActive(cur)
    }
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('keydown', onKey)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey) }
  }, [])
  return (
    <header className={`nav ${solid || open ? 'is-solid' : ''}`}>
      <a href="#home" className="nav-logo" aria-label={site.name}><img src={images.logo} alt="" /></a>
      <nav id="navlinks" className={open ? 'open' : ''} aria-label="Main">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined}>
            {label}{active === id && <motion.i layoutId="drop" className="nav-drop" />}
          </a>
        ))}
        <Splash className="btn-gold btn-sm" href={site.swiggy} target="_blank" rel="noreferrer">Order on Swiggy</Splash>
      </nav>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="navlinks" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}
