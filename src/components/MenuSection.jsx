import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { categories } from '../data/menu'
import { Heading, Splash } from './fx'

const tabs = ['All', 'Juice', 'Milkshakes', 'Chocolate Milkshakes', 'Vanilla Milkshakes', 'Cream & Blossom', 'Mojito', 'Pizza', 'Burger', 'Fries', 'Sandwich', 'Grill Sandwich', 'Kulcha', 'Other Special', 'Beverages']
const chocolate = ['choco']
const green = ['juice', 'mojito']

export default function MenuSection() {
  const [tab, setTab] = useState('Juice')
  const top = useRef(null)
  const shown = categories.filter((c) => tab === 'All' || c.tab === tab)
  const pick = (t) => {
    setTab(t)
    const el = top.current
    if (el.getBoundingClientRect().top < 0) window.__lenis ? window.__lenis.scrollTo(el, { offset: -60, immediate: true }) : el.scrollIntoView()
  }
  return (
    <section id="menu" className="menu" aria-labelledby="menu-h">
      <div className="wrap"><Heading no="02" id="menu-h" note="Prices in rupees, as on our menu boards.">The menu board</Heading></div>
      <div ref={top} />
      <div className="tabs" role="group" aria-label="Menu categories">
        {tabs.map((t) => <Splash as="button" type="button" key={t} className="tab" aria-pressed={tab === t} onClick={() => pick(t)}>{t}</Splash>)}
      </div>
      <div className="wrap board">
        {shown.map((c) => (
          <div key={`${tab}-${c.id}`} className="cat">
            <h3>{c.title}{c.note && <small>{c.note}</small>}</h3>
            <ul className={c.columns ? 'two' : ''}>
              {c.items.map((it, i) => (
                <motion.li key={it.name} className={chocolate.includes(c.id) ? 'choc' : green.includes(c.id) ? 'fresh' : ''}
                  initial={{ opacity: 0, scale: 0.9, y: 14 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18, delay: (i % 6) * 0.04 }}>
                  <span className="name">{it.name}</span>
                  <span className="prices">
                    {it.prices.map((p, k) => p === null ? null : (
                      <span key={k}>{c.columns && <small>{c.columns[k]}</small>}<b>₹{p}</b></span>
                    ))}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
