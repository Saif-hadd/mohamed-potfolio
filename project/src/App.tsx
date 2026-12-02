import { useEffect, useMemo, useState } from 'react'

type IconName = 'arrow' | 'download' | 'menu' | 'close' | 'mail' | 'phone' | 'pin' | 'spark' | 'chevron'

type GalleryItem = {
  image: string
  title: string
  category: string
  section: 'cakes' | 'pastries' | 'viennoiserie' | 'craft'
  note: string
  landscape?: boolean
}

const image = (number: number) => `/images/img-${String(number).padStart(3, '0')}.jpeg`

const gallery: GalleryItem[] = [
  { image: image(14), title: 'Chocolate & berry cake', category: 'Signature cake', section: 'cakes', note: 'Glossy finish, layered texture' },
  { image: image(16), title: 'Fresh fruit celebration cake', category: 'Signature cake', section: 'cakes', note: 'Hand-finished with seasonal fruit' },
  { image: image(17), title: 'Raspberry mirror cake', category: 'Signature cake', section: 'cakes', note: 'Clean glaze, precise finish' },
  { image: image(18), title: 'Strawberry cream cake', category: 'Signature cake', section: 'cakes', note: 'Soft cream and fruit composition' },
  { image: image(26), title: 'Pistachio & chocolate cake', category: 'Signature cake', section: 'cakes', note: 'Contrast of colour and texture' },
  { image: image(31), title: 'Modern chocolate cake', category: 'Signature cake', section: 'cakes', note: 'Dark chocolate, refined garnish' },
  { image: image(60), title: 'Chocolate fruit tart', category: 'Signature cake', section: 'cakes', note: 'Rich finish with fresh berries' },
  { image: image(61), title: 'Raspberry entremets', category: 'Signature cake', section: 'cakes', note: 'Balanced colour and structure' },
  { image: image(0), title: 'Petit gateaux collection', category: 'Fine pastry', section: 'pastries', note: 'Individual portions, plated with care' },
  { image: image(1), title: 'Macaron & cream verrine', category: 'Fine pastry', section: 'pastries', note: 'Light textures, polished presentation' },
  { image: image(2), title: 'Layered dessert', category: 'Fine pastry', section: 'pastries', note: 'Crisp, creamy and fruit elements' },
  { image: image(5), title: 'White chocolate verrines', category: 'Fine pastry', section: 'pastries', note: 'A delicate dessert service' },
  { image: image(6), title: 'Chocolate celebration cake', category: 'Fine pastry', section: 'pastries', note: 'Chocolate work and edible detail' },
  { image: image(7), title: 'Citrus & raspberry cheesecake', category: 'Fine pastry', section: 'pastries', note: 'Fresh acidity, restrained garnish' },
  { image: image(10), title: 'Chocolate berry verrine', category: 'Fine pastry', section: 'pastries', note: 'Layered mousse and fruit' },
  { image: image(12), title: 'Berry plated dessert', category: 'Fine pastry', section: 'pastries', note: 'Individual plating for service' },
  { image: image(51), title: 'Pistachio petits fours', category: 'Fine pastry', section: 'pastries', note: 'Consistent size, clean finish' },
  { image: image(71), title: 'Pistachio layered squares', category: 'Fine pastry', section: 'pastries', note: 'Traditional flavour, precise cut' },
  { image: image(55), title: 'Butter croissants', category: 'Viennoiserie', section: 'viennoiserie', note: 'Laminated layers and even bake' },
  { image: image(58), title: 'Pain au chocolat', category: 'Viennoiserie', section: 'viennoiserie', note: 'Crisp exterior, open crumb' },
  { image: image(63), title: 'Puff pastry detail', category: 'Viennoiserie', section: 'viennoiserie', note: 'Visible lamination and lift' },
  { image: image(69), title: 'Individual croissant', category: 'Viennoiserie', section: 'viennoiserie', note: 'Regular shape and colour' },
  { image: image(80), title: 'Pastry braid', category: 'Viennoiserie', section: 'viennoiserie', note: 'Layered pastry with chocolate' },
  { image: image(82), title: 'Bakery production', category: 'Viennoiserie', section: 'viennoiserie', note: 'A selection from the daily bake' },
  { image: image(74), title: 'Petit fours service', category: 'Craft', section: 'craft', note: 'A composed dessert presentation', landscape: true },
  { image: image(86), title: 'Buffet presentation', category: 'Craft', section: 'craft', note: 'Production for hospitality service', landscape: true },
  { image: image(22), title: 'Dessert plating', category: 'Craft', section: 'craft', note: 'Composition, balance and detail' },
  { image: image(87), title: 'Service preparation', category: 'Craft', section: 'craft', note: 'Consistency across a dessert display', landscape: true },
]

const sections = [
  { id: 'cover', label: 'Cover' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'work', label: 'Selected work' },
  { id: 'contact', label: 'Contact' },
]

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true }
  if (name === 'arrow') return <svg {...common}><path d="M5 12h13" /><path d="m13 6 6 6-6 6" /></svg>
  if (name === 'download') return <svg {...common}><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 21h16" /></svg>
  if (name === 'menu') return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
  if (name === 'close') return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>
  if (name === 'mail') return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m3 7 9 6 9-6" /></svg>
  if (name === 'phone') return <svg {...common}><path d="M7 4h3l1.5 4-2 1.5a15 15 0 0 0 5 5l1.5-2 4 1.5v3c0 1-1 2-2 2C10 19.5 4.5 14 4.5 6c0-1 1-2 2.5-2Z" /></svg>
  if (name === 'pin') return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
  if (name === 'spark') return <svg {...common}><path d="m12 3 1.3 5.7L19 10l-5.7 1.3L12 17l-1.3-5.7L5 10l5.7-1.3L12 3Z" /><path d="m19 16 .5 2.5L22 19l-2.5.5L19 22l-.5-2.5L16 19l2.5-.5L19 16Z" /></svg>
  return <svg {...common}><path d="m9 6 6 6-6 6" /></svg>
}

function SectionLabel({ number, eyebrow, title, light = false }: { number: string; eyebrow: string; title: string; light?: boolean }) {
  return <div className={`section-label ${light ? 'section-label--light' : ''}`}>
    <span className="section-number">{number}</span>
    <span className="section-rule" />
    <span className="section-eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
  </div>
}

function App() {
  const [active, setActive] = useState('cover')
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState<'all' | GalleryItem['section']>('all')
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-18% 0px -58% 0px', threshold: [0.05, 0.3, 0.7] })
    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  const filteredGallery = useMemo(() => filter === 'all' ? gallery : gallery.filter((item) => item.section === filter), [filter])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="portfolio-shell">
      <header className="side-nav">
        <button className="monogram" onClick={() => scrollTo('cover')} aria-label="Back to cover">MH<span>.</span></button>
        <nav className="side-links" aria-label="Portfolio sections">
          {sections.map((section) => <button key={section.id} className={active === section.id ? 'is-active' : ''} onClick={() => scrollTo(section.id)}><span>{section.label}</span><i /></button>)}
        </nav>
      </header>

      <header className={`mobile-header ${menuOpen ? 'is-open' : ''}`}>
        <button className="monogram" onClick={() => scrollTo('cover')} aria-label="Back to cover">MH<span>.</span></button>
        <button className="menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        {menuOpen && <nav className="mobile-menu">{sections.map((section) => <button key={section.id} onClick={() => scrollTo(section.id)}>{section.label}<Icon name="chevron" size={15} /></button>)}</nav>}
      </header>

      <main className="content">
        <section className="cover page-section" id="cover">
          <img className="cover-image" src={image(14)} alt="Chocolate and berry cake with a glossy finish" />
          <div className="cover-overlay" />
          <div className="cover-topline"><span>Professional culinary portfolio</span><span>01 — 06</span></div>
          <div className="cover-content">
            <p className="cover-kicker">Chef de Partie · Pastry</p>
            <h1>Mohamed<br /><em>Haddad</em></h1>
            <div className="cover-bottom"><p>Craftsmanship.<br />Creativity. Precision.</p><span className="cover-location">Riyadh, Saudi Arabia <i /></span></div>
          </div>
          <button className="scroll-cue" onClick={() => scrollTo('about')}><span>Explore portfolio</span><Icon name="arrow" size={16} /></button>
        </section>

        <section className="about page-section light-section" id="about">
          <div className="about-grid">
            <div className="about-copy">
              <SectionLabel number="02" eyebrow="The person behind the pastry" title="About me" />
              <p className="lead-copy">A pastry professional with seven years of experience across Tunisia and Saudi Arabia, bringing quiet precision and a strong sense of finish to every service.</p>
              <p className="body-copy">Mohamed Haddad works across pastry preparation, plated desserts, celebration cakes and hospitality production. His approach is rooted in quality, consistency and the belief that a dessert should be as memorable to look at as it is to taste.</p>
              <button className="text-link" onClick={() => scrollTo('contact')}>Start a conversation <Icon name="arrow" size={16} /></button>
            </div>
            <div className="about-visual"><img src={image(45)} alt="Dessert selection prepared for hospitality service" /><div className="about-caption"><span>Selected work</span><strong>Details that<br />speak for themselves.</strong></div></div>
          </div>
          <div className="stat-row"><div><strong>07</strong><span>Years of<br />experience</span></div><div><strong>02</strong><span>Markets<br />served</span></div><div><strong>04</strong><span>Hospitality<br />experiences</span></div><div><strong>01</strong><span>Clear standard:<br />excellence</span></div></div>
        </section>

        <section className="journey page-section dark-section" id="journey">
          <div className="journey-head"><SectionLabel number="03" eyebrow="A path built in pastry" title="Professional journey" light /><p>From the Mediterranean coast of Tunisia to the high standards of Riyadh hospitality, each kitchen has shaped a thoughtful, dependable pastry professional.</p></div>
          <div className="timeline">
            <article className="timeline-item"><span className="timeline-index">01</span><div><p className="timeline-place">Riyadh · Saudi Arabia</p><h3>Masalla Catering Company</h3><p>Hospitality catering, production and dessert presentation.</p></div></article>
            <article className="timeline-item"><span className="timeline-index">02</span><div><p className="timeline-place">Djerba · Tunisia</p><h3>Hôtel Cedriana</h3><p>Hotel pastry operations and service preparation.</p></div></article>
            <article className="timeline-item"><span className="timeline-index">03</span><div><p className="timeline-place">Zarzis · Tunisia</p><h3>Hôtel Jektis</h3><p>Production, finishing and pastry presentation.</p></div></article>
            <article className="timeline-item"><span className="timeline-index">04</span><div><p className="timeline-place">Zarzis · Tunisia</p><h3>Hôtel Odyssée</h3><p>Foundations in professional hotel pastry.</p></div></article>
          </div>
          <div className="training-card"><div className="training-mark"><Icon name="spark" size={24} /></div><div><p className="timeline-place">Professional training · 2015 — 2018</p><h3>Vocational Training Certificate in Pastry Making</h3><p>Tunisian Agency for Vocational Training (ATFP)</p></div></div>
        </section>

        <section className="expertise page-section light-section" id="expertise">
          <div className="expertise-grid"><div><SectionLabel number="04" eyebrow="Technique & discipline" title="Culinary expertise" /><p className="lead-copy">A practical pastry repertoire shaped by repetition, service and close attention to the smallest details.</p></div><div className="skill-list">{['Pastry preparation', 'Cake decoration', 'Creams & fillings', 'Chocolate handling', 'Food hygiene', 'Quality control', 'Kitchen equipment operation'].map((skill, index) => <div className="skill-item" key={skill}><span>0{index + 1}</span><strong>{skill}</strong><Icon name="arrow" size={15} /></div>)}</div></div>
          <div className="expertise-strip"><img src={image(49)} alt="A selection of plated fine desserts" /><img src={image(51)} alt="Pistachio petit fours arranged for service" /><div className="strip-note"><span>01 / 03</span><strong>Precision is<br /><em>a habit.</em></strong></div></div>
        </section>

        <section className="work page-section" id="work">
          <div className="work-head"><SectionLabel number="05" eyebrow="A visual record of the craft" title="Selected work" /><p>Real pastry work, photographed in the environments where it was made. Browse by discipline or explore the full selection.</p></div>
          <div className="filter-bar" role="group" aria-label="Filter selected work">{[['all', 'All work'], ['cakes', 'Signature cakes'], ['pastries', 'Fine pastries'], ['viennoiserie', 'Viennoiserie'], ['craft', 'Behind the craft']].map(([key, label]) => <button key={key} className={filter === key ? 'is-active' : ''} onClick={() => setFilter(key as 'all' | GalleryItem['section'])}>{label}</button>)}</div>
          <div className="gallery-grid">{filteredGallery.map((item, index) => <button className={`gallery-card card-${(index % 6) + 1} ${item.landscape ? 'gallery-card--landscape' : ''}`} key={`${item.image}-${item.title}`} onClick={() => setLightbox(item)}><img src={item.image} alt={item.title} loading={index > 5 ? 'lazy' : undefined} /><span className="gallery-card-overlay"><small>{item.category}</small><strong>{item.title}</strong><em>{item.note}</em><i><Icon name="arrow" size={15} /></i></span></button>)}</div>
        </section>

        <section className="contact page-section dark-section" id="contact">
          <div className="contact-layout"><div className="contact-heading"><SectionLabel number="06" eyebrow="For the next table, team or kitchen" title="Let’s create something memorable." light /><p>Available for opportunities with international hotels, luxury resorts, fine dining restaurants, premium pâtisseries and catering teams across the Gulf region.</p><a className="contact-cta" href="mailto:haddadmohamed311@gmail.com">Get in touch <Icon name="arrow" size={17} /></a></div><div className="contact-card"><p className="contact-name">Mohamed Haddad</p><p className="contact-role">Chef de Partie — Pastry</p><div className="contact-details"><a href="tel:+966547530550"><Icon name="phone" size={17} />+966 54 753 0550</a><a href="mailto:haddadmohamed311@gmail.com"><Icon name="mail" size={17} />haddadmohamed311@gmail.com</a><span><Icon name="pin" size={17} />Riyadh, Saudi Arabia</span></div><div className="languages"><span>Languages</span><strong>Arabic <i>Native</i></strong><strong>English <i>Intermediate</i></strong><strong>French <i>Intermediate</i></strong></div></div></div>
          <div className="closing-line"><span>Passion for Pastry. Commitment to Excellence.</span><button onClick={() => window.print()}><Icon name="download" size={16} />Print / save portfolio</button></div>
        </section>
      </main>

      {lightbox && <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title} onClick={() => setLightbox(null)}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image"><Icon name="close" /></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><img src={lightbox.image} alt={lightbox.title} /><div><span>{lightbox.category}</span><h2>{lightbox.title}</h2><p>{lightbox.note}</p></div></div></div>}
    </div>
  )
}

export default App
