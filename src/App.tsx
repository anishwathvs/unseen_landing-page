import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Globe2, Menu, Search, X, MapPin, Compass, CalendarDays, Clock3, Plus, Minus, Check, Instagram, Heart } from 'lucide-react'

type Place = { name: string; region: string; country: string; image: string; tag: string; days: string; category: string }
const places: Place[] = [
  { name: 'Dolomites', region: 'South Tyrol', country: 'Italy', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85', tag: 'Mountain escapes', days: '5–7 days' , category: 'Mountains' },
  { name: 'Marrakech', region: 'The Red City', country: 'Morocco', image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1200&q=85', tag: 'Culture & colour', days: '3–4 days' , category: 'Culture' },
  { name: 'Lago di Braies', region: 'South Tyrol', country: 'Italy', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85', tag: 'Slow travel', days: '2–3 days' , category: 'Mountains' },
  { name: 'Kyoto', region: 'Kansai', country: 'Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85', tag: 'Culture & craft', days: '4–6 days' , category: 'Culture' },
  { name: 'Patagonia', region: 'Aysén', country: 'Chile', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85', tag: 'Wild places', days: '7–10 days' , category: 'Wild' },
  { name: 'Amalfi Coast', region: 'Campania', country: 'Italy', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85', tag: 'Coastal days', days: '4–5 days' , category: 'Coast' },
  { name: 'Faroe Islands', region: 'North Atlantic', country: 'Denmark', image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85', tag: 'Edge of the world', days: '5–7 days', category: 'Wild' },
  { name: 'Chefchaouen', region: 'Rif Mountains', country: 'Morocco', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85', tag: 'Blue city stories', days: '2–3 days', category: 'Culture' },
  { name: 'Madeira', region: 'Atlantic Ocean', country: 'Portugal', image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=85', tag: 'Island rhythms', days: '4–6 days', category: 'Coast' },
]
const heroSlides = [
  { title: 'Find your\\nelsewhere.', place: 'Lofoten Islands, Norway', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=2200&q=90', note: 'A quieter kind of wild.' },
  { title: 'Take the\\nlong way.', place: 'Dolomites, Italy', image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2200&q=90', note: 'For the love of the in-between.' },
  { title: 'Stay a little\\nlonger.', place: 'Kyoto, Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=2200&q=90', note: 'Let a place unfold slowly.' },
]
const itineraries = [
  { id: '01', title: 'A week in the wild', place: 'Lofoten Islands, Norway', region: 'Europe', days: 7, image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=85', intro: 'A slow route through fishing villages, quiet beaches and dramatic Arctic landscapes.', stops: ['Reine — arrive, wander the harbour and settle in', 'Hamnøy — coastal trails and red cabins', 'Haukland — a long beach walk beneath the peaks'] },
  { id: '02', title: 'The art of Kyoto', place: 'Kyoto, Japan', region: 'Asia', days: 5, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85', intro: 'Early temple walks, craft streets, garden pauses and neighbourhood food.', stops: ['Higashiyama — old lanes before the crowds', 'Arashiyama — bamboo groves and riverside paths', 'Nishiki — market flavours and small discoveries'] },
  { id: '03', title: 'Between sea & stone', place: 'Amalfi Coast, Italy', region: 'Europe', days: 4, image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=85', intro: 'A coastal escape shaped by cliffside villages, boat rides and unhurried lunches.', stops: ['Ravello — gardens above the sea', 'Amalfi — the old town and waterfront', 'Path of the Gods — a panoramic coastal walk'] },
]
const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.22, 1, 0.36, 1] } } }

export default function App() {
  const [slide, setSlide] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [activeFilter, setActiveFilter] = useState('All')
  const [tripOpen, setTripOpen] = useState(false)
  const [tripDays, setTripDays] = useState(7)
  const [tripRegion, setTripRegion] = useState('Anywhere')
  const [activeItinerary, setActiveItinerary] = useState<string | null>(null)
  const current = heroSlides[slide]

  useEffect(() => {
    const timer = window.setInterval(() => setSlide(value => (value + 1) % heroSlides.length), 7200)
    return () => window.clearInterval(timer)
  }, [])
  const galleryPlaces = useMemo(() => activeFilter === 'All' ? places : places.filter(p => p.category === activeFilter), [activeFilter])
  const filtered = useMemo(() => places.filter(p => `${p.name} ${p.country} ${p.region} ${p.tag}`.toLowerCase().includes(query.toLowerCase())), [query])

  const toggleSave = (name: string) => setSaved(old => old.includes(name) ? old.filter(x => x !== name) : [...old, name])
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

  return <div className="site-shell">
    <header className="nav-wrap">
      <a className="brand" href="#" aria-label="UNSEEN home"><span className="brand-mark">U.</span><span>UNSEEN<small>THE ART OF GOING</small></span></a>
      <nav className="desktop-nav">
        <button onClick={() => scrollTo('discover')}>Destinations</button>
        <button onClick={() => scrollTo('itineraries')}>Journeys</button>
        <button onClick={() => scrollTo('journal')}>Journal</button>
        <button onClick={() => scrollTo('philosophy')}>Our point of view</button>
      </nav>
      <div className="nav-actions">
        <button className="icon-button search-trigger" aria-label="Search destinations" onClick={() => setSearchOpen(true)}><Search size={18}/></button>
        <button className="nav-cta" onClick={() => setTripOpen(true)}>Plan a journey <ArrowUpRight size={16}/></button>
        <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu size={20}/></button>
      </div>
    </header>

    <main>
      <section className="hero" id="top">
        <AnimatePresence mode="wait">
          <motion.div key={slide} className="hero-image" style={{ backgroundImage: `url(${current.image})` }} initial={{ opacity: .4, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1 }}/>
        </AnimatePresence>
        <div className="hero-shade"/>
        <div className="hero-topline">
          <span className="hero-index">UNSEEN / FIELD GUIDE 2026</span>
          <span className="hero-top-right"><Globe2 size={13}/> THE WORLD IS STILL WILD</span>
        </div>



        <div className="hero-content">
          <motion.div key={`copy-${slide}`} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
            <p className="eyebrow light"><span className="eyebrow-line"/> INDEPENDENT TRAVEL, THOUGHTFULLY FOUND</p>
            <h1>{current.title.split('\\n').map((line, i) => <span key={i}>{line}</span>)}</h1>
            <p className="hero-sub">{current.note}</p>
            <button className="hero-link" onClick={() => scrollTo('discover')}>Explore the world <span><ArrowDown size={16}/></span></button>
          </motion.div>
        </div>

        <div className="hero-social-rail">
          <button className={saved.includes(current.place) ? 'is-active' : ''} onClick={() => toggleSave(current.place)} aria-label="Save this destination"><Heart size={25} fill={saved.includes(current.place) ? 'currentColor' : 'none'}/><small>{saved.includes(current.place) ? 'SAVED' : 'SAVE'}</small></button>
          <button onClick={() => setTripOpen(true)} aria-label="Plan this destination"><Compass size={25}/><small>PLAN</small></button>
          <button onClick={() => { setQuery(current.place.split(',')[0]); setSearchOpen(true) }} aria-label="Find similar destinations"><Search size={24}/><small>FIND</small></button>
        </div>


        <div className="hero-bottom">
          <div className="hero-location"><MapPin size={14}/><span>{current.place}</span></div>
          <div className="slide-controls">{heroSlides.map((s, i) => <button key={s.place} className={slide === i ? 'active' : ''} onClick={() => setSlide(i)} aria-label={`Show slide ${i+1}`}><span/></button>)}</div>
          <span className="slide-count">0{slide+1} <i>/</i> 0{heroSlides.length}</span>
        </div>
      </section>

      <section className="intro section-pad" id="philosophy">
        <div className="intro-kicker"><span>01</span><span className="rule"/></div>
        <div className="intro-copy">
          <p className="eyebrow">A DIFFERENT WAY TO SEE THE WORLD</p>
          <h2>Not just places.<br/><em>Perspectives.</em></h2>
        </div>
        <div className="intro-aside"><p>We look beyond the obvious to bring you places with a pulse, stories with a soul, and journeys that stay with you long after you return.</p><a onClick={() => scrollTo('journal')}>The UNSEEN approach <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="discover section-pad" id="discover">
        <div className="section-heading">
          <div><p className="eyebrow">THE WORLD, MORE INTIMATELY</p><h2>Somewhere <em>to begin.</em></h2></div>
          <button className="text-link" onClick={() => setSearchOpen(true)}>Find your place <ArrowUpRight size={16}/></button>
        </div>
        <div className="gallery-filters" role="group" aria-label="Filter destinations">
          {['All', 'Mountains', 'Culture', 'Coast', 'Wild'].map(filter => <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>{filter}<span>{filter === 'All' ? places.length : places.filter(p => p.category === filter).length}</span></button>)}
        </div>
        <div className="place-grid">
          <AnimatePresence mode="popLayout">
          {galleryPlaces.map((place, i) => <motion.article
            className={`place-card place-${i+1}`} key={place.name}
            initial={{ opacity: 0, y: 42, scale: .975 }}
            exit={{ opacity: 0, y: 22, scale: .97, transition: { duration: .22 } }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: .12 }}
            transition={{ duration: .72, delay: i * .09, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -7, transition: { duration: .24, delay: 0 } }}
            layout
          >
            <button className="place-image" onClick={() => { setQuery(place.name); setSearchOpen(true) }} aria-label={`Explore ${place.name}`}>
              <span className="place-image-media" style={{ backgroundImage: `url(${place.image})` }} aria-hidden="true" />
              <span className="place-number">0{i+1}</span><span className="place-open"><ArrowUpRight size={19}/></span>
              <span className="place-caption"><small>{place.country.toUpperCase()} · {place.region.toUpperCase()}</small><strong>{place.name}</strong></span>
            </button>
            <div className="place-meta"><span>{place.tag}</span><button onClick={() => toggleSave(place.name)} className={saved.includes(place.name) ? 'saved' : ''}>{saved.includes(place.name) ? 'Saved' : 'Save place'} {saved.includes(place.name) ? <Check size={13}/> : <Plus size={13}/>}</button></div>
          </motion.article>)}
          </AnimatePresence>
        </div>
        <div className="discover-foot"><span>CURATED WITH CURIOSITY, NEVER BY ALGORITHM.</span><span>{String(galleryPlaces.length).padStart(2, '0')} / 09 DESTINATIONS</span></div>
      </section>

      <section className="feature-story" id="journal">
        <div className="feature-image"/>
        <div className="feature-copy">
          <p className="eyebrow light">FIELD NOTES / 001</p>
          <h2>The beauty<br/>of getting<br/><em>a little lost.</em></h2>
          <p>Some journeys are measured in miles. The best ones are measured in moments you didn't plan for.</p>
          <button className="light-link" onClick={() => setTripOpen(true)}>Read the field notes <ArrowUpRight size={16}/></button>
          <span className="feature-index">A NOTE ON SLOW TRAVEL — 04 MIN READ</span>
        </div>
      </section>

      <section className="journal-strip section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">THE UNSEEN JOURNAL</p><h2>Stories worth <em>the detour.</em></h2></div>
          <button className="text-link" onClick={() => setSearchOpen(true)}>Explore stories <ArrowUpRight size={16}/></button>
        </div>
        <div className="journal-grid">
          <article className="journal-card journal-large"><div className="journal-img journal-img-one"/><p className="eyebrow">PEOPLE & PLACES · 6 MIN</p><h3>In the company of mountains</h3><p>On finding a slower rhythm in the high places of the world.</p></article>
          <article className="journal-card"><div className="journal-img journal-img-two"/><p className="eyebrow">CULTURE · 4 MIN</p><h3>Small rituals, big meaning</h3><p>Everyday moments that tell you what a place is made of.</p></article>
          <article className="journal-card"><div className="journal-img journal-img-three"/><p className="eyebrow">ON THE ROAD · 8 MIN</p><h3>Leave room for the unexpected</h3><p>A case for plans that leave a little space.</p></article>
        </div>
      </section>

      <section className="itinerary-section section-pad" id="itineraries">
        <div className="section-heading">
          <div><p className="eyebrow">ROUTES WITH ROOM TO BREATHE</p><h2>Journeys, <em>not checklists.</em></h2></div>
          <span className="itinerary-note">THOUGHTFUL ROUTES · FLEXIBLE BY DESIGN</span>
        </div>
        <div className="itinerary-grid">
          {itineraries.map((item) => <article className={`itinerary-card ${activeItinerary === item.id ? 'is-open' : ''}`} key={item.id}>
            <button className="itinerary-visual" style={{ backgroundImage: `url(${item.image})` }} onClick={() => setActiveItinerary(activeItinerary === item.id ? null : item.id)} aria-expanded={activeItinerary === item.id}>
              <span className="itinerary-id">ROUTE {item.id}</span><span className="itinerary-duration">{item.days} DAYS</span><span className="itinerary-title">{item.title}</span><span className="itinerary-plus">{activeItinerary === item.id ? '−' : '+'}</span>
            </button>
            <div className="itinerary-info"><span>{item.place}</span><span>{item.region}</span></div>
            {activeItinerary === item.id && <motion.div className="itinerary-details" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}><p>{item.intro}</p><ol>{item.stops.map((stop, i) => <li key={stop}><b>0{i+1}</b>{stop}</li>)}</ol><button onClick={() => { setTripRegion(item.region); setTripDays(item.days); setTripOpen(true) }}>Make this journey yours <ArrowUpRight size={15}/></button></motion.div>}
          </article>)}
        </div>
        <p className="itinerary-disclaimer">Sample itineraries for inspiration. Travel times, access and local conditions should be checked before departure.</p>
      </section>

      <section className="planner-band">
        <div className="planner-text"><p className="eyebrow light">YOUR NEXT CHAPTER STARTS HERE</p><h2>Make room<br/>for <em>somewhere.</em></h2><p>Start with a feeling. We'll help you find the place.</p><button className="planner-button" onClick={() => setTripOpen(true)}>Plan your journey <ArrowUpRight size={16}/></button></div>
        <div className="planner-photo"/>
        <span className="planner-stamp">GO<br/>BEYOND<br/>THE KNOWN</span>
      </section>
    </main>

    <footer className="footer">
      <div className="footer-top"><a className="brand brand-footer" href="#"><span className="brand-mark">U.</span><span>UNSEEN<small>THE ART OF GOING</small></span></a><p>For the curious.<br/>For the considered.<br/>For everywhere in between.</p><div className="footer-social"><a href="#journal" aria-label="Instagram"><Instagram size={18}/></a><a href="#discover" aria-label="Explore"><Compass size={18}/></a></div></div>
      <div className="footer-bottom"><span>© 2026 UNSEEN TRAVEL STUDIO</span><span>MADE FOR THE WAY YOU WANDER.</span><a href="#top">BACK TO TOP ↑</a></div>
    </footer>

    <AnimatePresence>
      {searchOpen && <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSearchOpen(false)}>
        <motion.div className="search-panel" initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={e => e.stopPropagation()}>
          <div className="panel-top"><span className="eyebrow">FIND YOUR ELSEWHERE</span><button className="icon-button" onClick={() => setSearchOpen(false)}><X/></button></div>
          <label className="search-input"><Search size={21}/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Try a place, country or feeling…"/></label>
          <div className="search-results"><span className="eyebrow">{filtered.length} PLACES TO EXPLORE</span>{filtered.map(p => <button key={p.name} onClick={() => { setSearchOpen(false); scrollTo('discover') }}><span>{p.name}<small>{p.region}, {p.country}</small></span><ArrowUpRight size={17}/></button>)}{filtered.length === 0 && <p className="empty-state">No places found. Try another search.</p>}</div>
        </motion.div>
      </motion.div>}
      {tripOpen && <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setTripOpen(false)}>
        <motion.div className="trip-panel" initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={e => e.stopPropagation()}>
          <div className="panel-top"><span className="eyebrow">A JOURNEY, YOUR WAY</span><button className="icon-button" onClick={() => setTripOpen(false)}><X/></button></div>
          <h2>Let's find your<br/><em>somewhere.</em></h2>
          <p className="panel-intro">A few starting points. The rest is yours to discover.</p>
          <label className="field-label">WHERE ARE YOU DREAMING OF?</label>
          <select value={tripRegion} onChange={e => setTripRegion(e.target.value)}><option>Anywhere</option><option>Europe</option><option>Asia</option><option>Africa</option><option>Americas</option><option>Oceania</option></select>
          <div className="days-control"><div><span className="field-label">HOW LONG DO YOU HAVE?</span><small>Make time for the unexpected.</small></div><div className="stepper"><button onClick={() => setTripDays(d => Math.max(2, d-1))}><Minus size={15}/></button><strong>{tripDays} <small>days</small></strong><button onClick={() => setTripDays(d => Math.min(30, d+1))}><Plus size={15}/></button></div></div>
          <div className="trip-summary"><span><Globe2 size={16}/> {tripRegion}</span><span><CalendarDays size={16}/> {tripDays} days</span><span><Clock3 size={16}/> Flexible dates</span></div>
          <button className="submit-trip" onClick={() => { setTripOpen(false); setQuery(tripRegion === 'Anywhere' ? '' : tripRegion); setSearchOpen(true) }}>Explore possibilities <ArrowUpRight size={17}/></button>
          <p className="fine-print">A starting point, not a booking. No dates or commitments needed.</p>
        </motion.div>
      </motion.div>}
      {menuOpen && <motion.div className="mobile-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="mobile-panel"><div className="panel-top"><a className="brand" href="#"><span className="brand-mark">U.</span><span>UNSEEN<small>THE ART OF GOING</small></span></a><button className="icon-button" onClick={() => setMenuOpen(false)}><X/></button></div><button onClick={() => scrollTo('discover')}>Destinations <ArrowUpRight/></button><button onClick={() => scrollTo('itineraries')}>Journeys <ArrowUpRight/></button><button onClick={() => scrollTo('journal')}>Journal <ArrowUpRight/></button><button onClick={() => scrollTo('philosophy')}>Our point of view <ArrowUpRight/></button><button className="nav-cta" onClick={() => { setMenuOpen(false); setTripOpen(true) }}>Plan a journey <ArrowUpRight/></button></div></motion.div>}
    </AnimatePresence>
  </div>
}