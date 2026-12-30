import { motion } from 'framer-motion'
import { MapPin, Phone, Clock } from 'lucide-react'
import { site } from './data/site'
import { categories } from './data/menu'
import { images } from './data/images'
import { useSmoothScroll, Preloader, Cursor, Splash, Bubbles, Heading, Wave } from './components/fx'
import Nav from './components/Nav'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import Gallery from './components/Gallery'

const count = (ids) => categories.filter((c) => ids.includes(c.id)).reduce((a, c) => a + c.items.length, 0)
const pour = { hide: { clipPath: 'inset(0 0 100% 0 round 0 0 50% 50%)' }, show: { clipPath: 'inset(-30% -8% -8% -8% round 0 0 0% 0%)' } }

export default function App() {
  useSmoothScroll()
  const juices = count(['juice'])
  const shakes = count(['shakes', 'choco', 'vanilla']) + 4 // plus the four cream milkshakes
  return (
    <>
      <Preloader />
      <Cursor />
      <div aria-hidden className="grain" />
      <Nav />
      <main>
        <Hero />
        <section className="highlights" aria-labelledby="hi-h">
          <div className="wrap">
            <Heading no="01" id="hi-h">Start with these</Heading>
            <ul>
              {site.highlights.map((h) => (
                <motion.li key={h.name} whileHover={{ y: -8, rotate: -1 }}>
                  <em>{h.tag}</em><h3>{h.name}</h3><b>{h.price}</b>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>
        <MenuSection />
        <section className="platter" aria-labelledby="pl-h">
          <Bubbles />
          <div className="wrap platter-grid">
            <div className="platter-pin">
              <div className="price-disc" aria-label={`₹${site.platter.price}`}><span>₹{site.platter.price}</span><small>all four</small></div>
            </div>
            <div>
              <Heading no="03" id="pl-h">The MJH Special Platter</Heading>
              <p className="lead">A toast, garlic bread, fries and a mojito on one order.</p>
              <ol>{site.platter.includes.map((x) => <motion.li key={x} initial={{ x: 60, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} viewport={{ once: true, amount: 0.3 }}>{x}</motion.li>)}</ol>
              <Splash className="btn-gold" href={`tel:${site.phoneE164}`}><Phone size={18} />Call the counter</Splash>
            </div>
          </div>
        </section>
        <motion.section id="about" className="about" aria-labelledby="ab-h" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
          {/* the section is observed; only this child is clipped, so it can always be detected */}
          <motion.div variants={pour} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <div className="wrap about-grid">
            <div>
              <Heading no="04" id="ab-h" inherit>From our counter</Heading>
              {site.about.map((p) => <p key={p}>{p}</p>)}
            </div>
            <img src={images.counter} alt="Counter board: fresh fruit juices, creamy milkshakes, pizza, sandwiches and burgers" width="450" height="252" loading="lazy" />
          </div>
          </motion.div>
        </motion.section>
        <section className="fruity" aria-labelledby="fr-h">
          <div className="wrap">
            <h2 id="fr-h">Fresh and fruity</h2>
            <div className="fruity-grid">
              <a href="#menu" className="f-juice"><b>{juices}</b><span>juices, from Aamla to Watermelon Anar</span></a>
              <a href="#menu" className="f-shake"><b>{shakes}</b><span>milkshakes: classic, chocolate, vanilla and cream</span></a>
            </div>
          </div>
        </section>
        <Gallery />
        {site.reviews.length > 0 && (
          <section className="reviews wrap"><h2>What people say</h2>
            {site.reviews.map((r) => <blockquote key={r.name}><p>{r.text}</p><footer>{r.name}, {r.rating}/5, {r.date}, {r.source}</footer></blockquote>)}
          </section>
        )}
        <section id="find" className="find" aria-labelledby="fd-h">
          <div className="wrap find-grid">
            <div>
              <Heading no="06" id="fd-h">Find us</Heading>
              <address>
                <p><MapPin /><span>{site.address}</span></p>
                <p><Phone /><a href={`tel:${site.phoneE164}`}>{site.phoneDisplay}</a></p>
                {site.hours && <p><Clock /><span>{site.hours}</span></p>}
              </address>
              <div className="actions">
                <Splash className="btn-red" href={site.swiggy} target="_blank" rel="noreferrer">Order on Swiggy</Splash>
                <Splash className="btn-outline" href={site.directions} target="_blank" rel="noreferrer">Get directions</Splash>
              </div>
            </div>
            {site.mapEmbed
              ? <iframe title="Map" src={site.mapEmbed} loading="lazy" />
              : <img src={images.signboard} alt="Look for this red signboard" width="838" height="304" loading="lazy" />}
          </div>
        </section>
      </main>
      <footer className="footer">
        <Wave fill="#5c0a12" flip />
        <Bubbles n={20} />
        <div className="wrap">
          <img src={images.logo} alt={site.nameMr} width="260" loading="lazy" />
          <p className="hand">{site.tagline}</p>
          <nav aria-label="Footer"><a href="#home">Home</a><a href="#menu">Menu</a><a href="#about">About</a><a href="#gallery">Gallery</a><a href="#find">Find us</a><a href={site.swiggy} target="_blank" rel="noreferrer">Swiggy</a>{site.socials.map((s) => <a key={s.url} href={s.url}>{s.label}</a>)}</nav>
          <p>{site.address}</p>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </footer>
    </>
  )
}
