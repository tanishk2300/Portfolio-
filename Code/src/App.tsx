// `BASE_URL` is `/` while developing locally and `/Portfolio-/` on GitHub Pages.
// Keeping public assets behind this helper prevents broken image links after deployment.
const imagePath = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`

const projects = [
  { number: '01', title: 'Stone & stories', type: 'Architecture', image: imagePath('frame-tree.jpeg') },
  { number: '02', title: 'A moment, held', type: 'Culture', image: imagePath('frame-culture-new.jpeg') },
  { number: '03', title: 'The golden hour', type: 'Light & place', image: imagePath('frame-fort-gate.jpeg') },
]

const packages = [
  { label: '01 / Capture', title: 'The Shoot', intro: 'For stories that need a visual start.', items: ['Creative planning', 'Cinematography', 'Footage handover'] },
  { label: '02 / Shape', title: 'The Edit', intro: 'For footage ready to become a story.', items: ['Footage review & assembly', 'Story-led editing', 'Colour & sound finishing'] },
  { label: '03 / Create', title: 'The Complete', intro: 'One vision, from the first shot to final cut.', items: ['Creative direction', 'Cinematography & editing', 'Final delivery formats'] },
]

const faqs = [
  ['How do I start a project?', 'Email tanishk2300@gmail.com or message @07_pbx on Instagram with your idea and timeline.'],
  ['Can we work on a custom package?', 'Yes. Get in touch to discuss the mix of filming and editing your project needs.'],
  ['Where can I watch your films?', 'Film projects and video links will be added to the work section soon.'],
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
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return <a className={className} href={href} onClick={goToSection}>{children}</a>
}

export default function App() {
  return <main className="site-main">
    <section id="top" className="home-slide site-slide">
      <header className="site-header shell">
      <a className="brand" href="#top">TANISHK JANGID<sup>®</sup></a>
      <nav aria-label="Primary navigation"><SectionLink target="work">Work</SectionLink><SectionLink target="about">About</SectionLink><SectionLink target="packages">Packages</SectionLink><SectionLink className="nav-button" target="contact">Let&apos;s talk <Arrow /></SectionLink></nav>
      <span className="menu-label">Menu</span>
      </header>
      <section className="hero shell slide-hero">
      <div className="hero-masthead">
        <img className="hero-image" src={imagePath('hero-portrait.png')} alt="Tanishk Jangid wearing sunglasses" />
        <div className="hero-gradient" />
        <div className="hero-identity"><Eyebrow>Cinematographer &amp; editor</Eyebrow><h1>Tanishk Jangid</h1></div>
      </div>
      <div className="hero-footer"><Eyebrow>Independent creative / portfolio</Eyebrow><Eyebrow>A different way of seeing.</Eyebrow><Eyebrow>Scroll to discover ↓</Eyebrow></div>
      </section>
    </section>
    <section className="about shell site-slide slide-about" id="about"><div className="about-layout"><div className="about-feature"><img className="portrait" src={imagePath('intro-fire.jpeg')} alt="A person sitting beside a fire" /><div className="intro-card"><Eyebrow>Framing stories. Creating feeling.</Eyebrow><p>I turn moments into images,<br />and images into stories.</p><SectionLink className="light-button" target="work">Explore my work <Arrow /></SectionLink></div></div><div className="about-copy"><Eyebrow>01 / Behind the frame</Eyebrow><h2>A feeling.<br />Before a frame.</h2><p>I&apos;m Tanishk Jangid, a cinematographer and editor. I bring a visual story together — from the first frame to the final cut.</p><div className="tags"><span>Cinematography</span><span>Editing</span><span>Visual stories</span></div><img className="detail-still" src={imagePath('detail-phone.jpeg')} alt="A hand holding a camera phone" /></div></div></section>
    <section className="work shell section site-slide slide-work" id="work"><div className="section-heading"><div><Eyebrow>02 / The portfolio</Eyebrow><h2>Selected frames</h2></div><p>A few things that caught my eye.<br />Photography, places and the details in between.</p></div><div className="project-grid">{projects.map((project) => <article className="project" key={project.number}><img src={project.image} alt="" /><div className="project-info"><h3>{project.title}</h3><span>{project.number}</span></div><Eyebrow>{project.type}</Eyebrow></article>)}</div><div className="work-foot"><Eyebrow>Motion work</Eyebrow><span>Film projects &amp; links coming soon</span></div></section>
    <section className="package-area site-slide slide-packages" id="packages"><div className="shell section packages"><div className="section-heading"><div><Eyebrow>03 / Packages</Eyebrow><h2>Your vision. My craft.</h2></div><p>A starting point for your project.<br />Package scope and prices to be confirmed.</p></div><div className="package-grid">{packages.map((item, index) => <article className={`package-card ${index === 2 ? 'featured' : ''}`} key={item.title}><Eyebrow>{item.label}</Eyebrow><h3>{item.title}</h3><p>{item.intro}</p><strong>Custom quote</strong><Eyebrow>Price to be added</Eyebrow><ul>{item.items.map((entry) => <li key={entry}>{entry}</li>)}</ul><Eyebrow>Sample scope · to be confirmed</Eyebrow><SectionLink target="contact">Discuss this package <Arrow /></SectionLink></article>)}</div><p className="package-note">Have something different in mind? Let&apos;s build a package around your project.</p></div></section>
    <section className="process shell section site-slide slide-process"><Eyebrow>04 / The process</Eyebrow><h2>Good work starts<br />with a conversation.</h2><div className="process-grid">{['Share the vision|Tell me your idea, references, timeline and what you need.', 'Make a plan|We shape the creative approach, scope and quote together.', 'Bring it to life|From the shoot to the edit, we build a story with intention.'].map((item, index) => { const [title, text] = item.split('|'); return <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article> })}</div></section>
    <section className="details shell section site-slide slide-details"><div className="details-faq"><Eyebrow>05 / The details</Eyebrow><h2>Before we create.</h2>{faqs.map(([question, answer]) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div><aside className="policy-card"><Eyebrow>Project policies</Eyebrow><Eyebrow>Draft · details to be updated</Eyebrow><h3>Booking &amp; payment</h3><p>Deposit, payment schedule, cancellation and rescheduling terms: to be confirmed.</p><h3>Delivery &amp; revisions</h3><p>Turnaround, included revisions and final file formats: to be agreed per project.</p><h3>Usage &amp; credits</h3><p>Licensing, music rights, ownership and portfolio usage: to be confirmed in writing.</p><h3>Privacy &amp; cookies</h3><p>Privacy notice, enquiry-data handling and any cookie consent: to be finalised before launch.</p><small>These are placeholders, not final legal terms.</small></aside></section>
    <section className="contact site-slide slide-contact" id="contact"><div className="shell"><Eyebrow>Have a story in mind?</Eyebrow><h2>Let&apos;s make it real.</h2><div className="contact-links"><a href="mailto:tanishk2300@gmail.com"><Eyebrow>Start a conversation</Eyebrow>tanishk2300@gmail.com <Arrow /></a><a href="https://instagram.com/07_pbx" target="_blank" rel="noreferrer"><Eyebrow>Find me on Instagram</Eyebrow>@07_pbx <Arrow /></a></div><p>Tell me about your project, your timeline and the feeling you want to create.</p></div></section>
    <footer className="shell"><span>© Tanishk Jangid. All rights reserved.</span><div><a href="#top">Privacy</a><a href="#top">Terms of service</a><a href="#top">Cancellation</a></div><a href="#top">Back to top ↑</a></footer>
  </main>
}
