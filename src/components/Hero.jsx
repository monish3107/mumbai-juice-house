import { motion, useScroll, useTransform } from 'framer-motion'
import { Phone } from 'lucide-react'
import { site } from '../data/site'
import { images } from '../data/images'
import { Splash, Bubbles, Wave } from './fx'

const Slice = ({ className, rind, flesh, style }) => (
  <motion.svg aria-hidden viewBox="0 0 100 100" className={`slice ${className}`} style={style}>
    <circle cx="50" cy="50" r="48" fill={rind} /><circle cx="50" cy="50" r="40" fill={flesh} />
    <path d="M50 10v80M10 50h80M22 22l56 56M78 22L22 78" stroke="#fff3d6" strokeWidth="3" /><circle cx="50" cy="50" r="5" fill="#fff3d6" />
  </motion.svg>
)

export default function Hero() {
  const { scrollY } = useScroll()
  const slow = useTransform(scrollY, [0, 800], [0, 140])
  const fast = useTransform(scrollY, [0, 800], [0, -110])
  let n = 0
  return (
    <section id="home" className="hero">
      <Bubbles n={18} />
      <Slice className="s1" rind="#ff8a00" flesh="#ffb81c" style={{ y: slow }} />
      <Slice className="s2" rind="#4c8c2b" flesh="#a7cf3a" style={{ y: fast }} />
      <Slice className="s3" rind="#2f6b2a" flesh="#e8344a" style={{ y: slow }} />
      <div className="hero-inner">
        <div className="hero-copy">
          <img className="hero-logo" src={images.logo} alt={site.nameMr} />
          <h1 aria-label={site.headline}>
            {site.headline.split(' ').map((w, i) => (
              <span aria-hidden key={i} className="word">
                {[...w].map((c, j) => (
                  <motion.span key={j} initial={{ y: '-90%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 1.25 + n++ * 0.035 }}>{c}</motion.span>
                ))}
              </span>
            ))}
          </h1>
          <p>{site.intro}</p>
          <div className="actions">
            <Splash className="btn-gold" href={site.swiggy} target="_blank" rel="noreferrer">Order on Swiggy</Splash>
            <Splash className="btn-line" href="#menu">View menu</Splash>
            <Splash className="btn-text" href={`tel:${site.phoneE164}`}><Phone size={18} />{site.phoneDisplay}</Splash>
          </div>
        </div>
        <figure className="hero-photo">
          <img src={images.storefront} alt="Mumbai Juice House shop front on Tagore Nagar Road" width="840" height="792" fetchPriority="high" />
          <figcaption>{site.tagline}</figcaption>
        </figure>
      </div>
      <Wave fill="#fff3d6" />
    </section>
  )
}
