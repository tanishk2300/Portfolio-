import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'

// `BASE_URL` is `/` while developing locally and `/Portfolio-/` on GitHub Pages.
// Keeping public assets behind this helper prevents broken image links after deployment.
const imagePath = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`

const projects = [
  { number: '01', title: 'Where the light stayed', type: 'Architecture', image: imagePath('frame-tree.jpeg') },
  { number: '02', title: 'A moment, held close', type: 'Culture', image: imagePath('frame-culture-new.jpeg') },
  { number: '03', title: 'The warmth after sunset', type: 'Light & place', image: imagePath('frame-fort-gate.jpeg') },
]

const packages = [
  { label: '01 / Capture', title: 'The First Frame', intro: 'For ideas waiting to become something you can feel.', items: ['Creative listening & planning', 'Cinematic capture', 'Footage shaped for the edit'] },
  { label: '02 / Shape', title: 'The Rhythm', intro: 'For raw moments that need a heartbeat, a pace and a home.', items: ['Thoughtful footage review', 'Emotion-led edit', 'Colour, sound & final polish'] },
  { label: '03 / Create', title: 'The Whole Story', intro: 'For films made with one feeling carried from first light to final frame.', items: ['Creative direction', 'Cinematography & editing', 'A considered final delivery'] },
]

const faqs = [
  ['How do we begin?', 'Send me the feeling, the idea or even the unfinished thought. Email tanishk2300@gmail.com or message @07_pbx on Instagram, and we will find the frame together.'],
  ['Can we make something just for us?', 'Always. Every story arrives differently, so we can shape a custom mix of filming and editing around what yours needs.'],
  ['Where can I watch the films?', 'New film projects and viewing links are being gathered for this space. Until then, the work is still unfolding.'],
]

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p> }
function Arrow() { return <span aria-hidden="true">↗</span> }

function SectionLink({ children, className, target }: { children: React.ReactNode, className?: string, target: string }) {
  const href = `#${target}`

  function goToSection(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    const section = document.getElementById(target)
    if (!section) return

    window.history.replaceState(null, '', href)
    section.scrollIntoView({ block: 'start' })
  }

  return <a className={className} href={href} onClick={goToSection}>{children}</a>
}

function subscribeToNavigation(notify: () => void) {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}

// Each page mounts its own main element, including the separate Work gallery.
function observeReveals(main: HTMLElement | null) {
  if (!main || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const items = main.querySelectorAll(`
    .about-feature, .about-copy, .section-heading, .project, .work-foot,
    .package-card, .package-note, .process > h2, .process-grid article,
    .details-faq, .policy-card, .contact h2, .contact-links
  `)
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue
      target.classList.replace('reveal-pending', 'reveal-in')
      observer.unobserve(target)
    }
  })

  items.forEach(item => {
    item.classList.add('reveal-pending')
    observer.observe(item)
  })

  return () => {
    observer.disconnect()
    items.forEach(item => item.classList.remove('reveal-pending', 'reveal-in'))
  }
}

function WorkGallery() {
  const title = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    title.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return <main className="site-main" ref={observeReveals}>
    <header className="site-header shell">
      <a className="brand" href="#top">TANISHK JANGID<sup>®</sup></a>
      <a className="nav-button" href="#top">← Back to portfolio</a>
    </header>
    <section className="work shell section" aria-labelledby="gallery-title">
      <div className="section-heading">
        <div>
          <Eyebrow>02 / Selected work</Eyebrow>
          <h1 id="gallery-title" tabIndex={-1} ref={title}>Frames that stay.</h1>
        </div>
        <p>A collection of glances, places and pauses.<br />The kind of details that ask you to look twice.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => <article className="project" key={project.number}>
          <img src={project.image} alt={project.title} />
          <div className="project-info"><h3>{project.title}</h3><span>{project.number}</span></div>
          <Eyebrow>{project.type}</Eyebrow>
        </article>)}
      </div>
      <div className="work-foot"><Eyebrow>Moving stories</Eyebrow><span>More films are on their way — made slowly, felt deeply.</span></div>
    </section>
  </main>
}

export default function App() {
  const viewingWork = useSyncExternalStore(subscribeToNavigation, () => window.location.hash === '#work')
  if (viewingWork) return <WorkGallery />
  return <main className="site-main" ref={observeReveals}>
    <section id="top" className="home-slide site-slide">
      <header className="site-header shell">
        <a className="brand" href="#top">TANISHK JANGID<sup>®</sup></a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a><SectionLink target="about">Story</SectionLink><SectionLink target="packages">Collaborate</SectionLink><SectionLink className="nav-button" target="contact">Start a story <Arrow /></SectionLink>
        </nav>
        <a className="menu-label nav-button" href="#work">Work</a>
      </header>
      <section className="hero shell slide-hero">
        <div className="hero-masthead">
          <img className="hero-image" src={imagePath('hero-portrait.png')} alt="Tanishk Jangid wearing sunglasses" />
          <div className="hero-gradient" />
          <div className="hero-identity"><Eyebrow>Editor of feeling &amp; light</Eyebrow><h1>Tanishk Jangid</h1></div>
        </div>
        <div className="hero-footer"><Eyebrow>Independent filmmaker / visual storyteller</Eyebrow><Eyebrow>Turning seconds into something that stays.</Eyebrow><Eyebrow>Enter the story ↓</Eyebrow></div>
      </section>
    </section>

    <section className="about shell site-slide slide-about" id="about">
      <div className="about-layout">
        <div className="about-feature">
          <img className="portrait" src={imagePath('intro-fire.jpeg')} alt="A person sitting beside a fire" />
          <div className="intro-card"><Eyebrow>Finding the pulse. Holding the feeling.</Eyebrow><p>I gather the small moments<br />and let them breathe into stories.</p><a className="light-button" href="#work">View my work <Arrow /></a></div>
        </div>
        <div className="about-copy">
          <Eyebrow>01 / The heart behind the frame</Eyebrow><h2>An emotion.<br />Before a cut.</h2><p>I&apos;m Tanishk Jangid — a cinematographer and editor drawn to the pause between moments. I shape images, sound and silence into stories that feel honest long after the screen goes dark.</p><div className="tags"><span>Cinematic editing</span><span>Visual memory</span><span>Stories with soul</span></div><img className="detail-still" src={imagePath('detail-phone.jpeg')} alt="A hand holding a camera phone" />
        </div>
      </div>
    </section>

    <section className="package-area site-slide slide-packages" id="packages">
      <div className="shell section packages">
        <div className="section-heading"><div><Eyebrow>03 / Ways to create</Eyebrow><h2>Your feeling.<br />My frame.</h2></div><p>Every project begins with a conversation.<br />Together, we find the shape it wants to take.</p></div>
        <div className="package-grid">{packages.map((item, index) => <article className={`package-card ${index === 2 ? 'featured' : ''}`} key={item.title}><Eyebrow>{item.label}</Eyebrow><h3>{item.title}</h3><p>{item.intro}</p><strong>Made around your story</strong><Eyebrow>A personal quote, after we talk</Eyebrow><ul>{item.items.map((entry) => <li key={entry}>{entry}</li>)}</ul><Eyebrow>Every scope is shaped with care</Eyebrow><SectionLink target="contact">Begin the conversation <Arrow /></SectionLink></article>)}</div>
        <p className="package-note">If your idea does not fit a box, it is probably worth making. Let&apos;s build the right shape for it.</p>
      </div>
    </section>

    <section className="process shell section site-slide slide-process">
      <Eyebrow>04 / The way we work</Eyebrow><h2>Every good story<br />starts with being heard.</h2>
      <div className="process-grid">{['Tell me what matters|Share the feeling, the references, the time you have and the thing you hope someone will remember.', 'Find the rhythm|We shape a clear creative path — honest, intentional and made for your story.', 'Let it live|From first shoot to final edit, we protect the feeling and bring it into the light.'].map((item, index) => { const [title, text] = item.split('|'); return <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article> })}</div>
    </section>

    <section className="details shell section site-slide slide-details">
      <div className="details-faq"><Eyebrow>05 / A few honest details</Eyebrow><h2>Before we begin.</h2>{faqs.map(([question, answer]) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div>
      <aside className="policy-card"><Eyebrow>The practical part</Eyebrow><Eyebrow>A clear agreement leaves more room for good work</Eyebrow><h3>Booking &amp; payment</h3><p>We will agree on the deposit, payment moments and any changes to the schedule before the work begins.</p><h3>Delivery &amp; revisions</h3><p>We will define the timeline, the number of refinements and the final formats around the needs of your project.</p><h3>Usage &amp; credit</h3><p>Music, ownership, licensing and portfolio use will always be confirmed clearly, in writing.</p><h3>Privacy &amp; care</h3><p>Your enquiry and project details deserve discretion. Any privacy or cookie information will be confirmed before launch.</p><small>These notes are a starting point; the final agreement will be shaped for your project.</small></aside>
    </section>

    <section className="contact site-slide slide-contact" id="contact">
      <div className="shell"><Eyebrow>Have a feeling worth keeping?</Eyebrow><h2>Let&apos;s give it a frame.</h2><div className="contact-links"><a href="mailto:tanishk2300@gmail.com"><Eyebrow>Write to me</Eyebrow>tanishk2300@gmail.com <Arrow /></a><a href="https://instagram.com/07_pbx" target="_blank" rel="noreferrer"><Eyebrow>Find the work in progress</Eyebrow>@07_pbx <Arrow /></a></div><p>Tell me what you are making, when it needs to live, and the feeling you want people to carry away.</p></div>
    </section>

    <footer className="shell"><span>© Tanishk Jangid. Stories made with intention.</span><div><a href="#top">Privacy</a><a href="#top">Terms of service</a><a href="#top">Cancellation</a></div><a href="#top">Return to the beginning ↑</a></footer>
  </main>
}
