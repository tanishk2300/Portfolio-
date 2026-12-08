const projects = [
  { number: '01', title: 'Stone & stories', type: 'Architecture', image: '/images/frame-castle.png' },
  { number: '02', title: 'A moment, held', type: 'Culture', image: '/images/frame-culture.png' },
  { number: '03', title: 'The golden hour', type: 'Light & place', image: '/images/frame-golden-hour.png' },
]

const services = [
  ['01', 'Cinematography', 'Thoughtful framing, light and movement.'],
  ['02', 'Film editing', 'Rhythm, structure and a story that stays.'],
  ['03', 'Visual finishing', 'A cohesive look, from colour to the final cut.'],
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

export default function App() {
  return <main id="top">
    <header className="site-header shell">
      <a className="brand" href="#top">TANISHK JANGID<sup>®</sup></a>
      <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#packages">Packages</a><a className="nav-button" href="#contact">Let&apos;s talk <Arrow /></a></nav>
      <span className="menu-label">Menu</span>
    </header>
    <section className="hero shell">
      <div className="hero-meta"><Eyebrow>Cinematographer &amp; editor</Eyebrow><Eyebrow>Independent creative / portfolio</Eyebrow></div>
      <h1>Tanishk Jangid</h1>
      <div className="hero-image"><img src="/images/hero-castle.png" alt="Amber fort in warm light" /><div className="hero-card"><Eyebrow>Framing stories. Creating feeling.</Eyebrow><p>I turn moments into images,<br />and images into stories.</p><a className="light-button" href="#work">Explore my work <Arrow /></a></div></div>
      <div className="hero-footer"><Eyebrow>A different way of seeing.</Eyebrow><Eyebrow>Scroll to discover ↓</Eyebrow></div>
    </section>
    <section className="about shell section" id="about"><img className="portrait" src="/images/portrait.png" alt="A hand holding a camera" /><div className="about-copy"><Eyebrow>01 / Behind the frame</Eyebrow><h2>A feeling.<br />Before a frame.</h2><p>I&apos;m Tanishk Jangid, a cinematographer and editor. I bring a visual story together — from the first frame to the final cut.</p><div className="tags"><span>Cinematography</span><span>Editing</span><span>Visual stories</span></div></div></section>
    <section className="work shell section" id="work"><div className="section-heading"><div><Eyebrow>02 / The portfolio</Eyebrow><h2>Selected frames</h2></div><p>A few things that caught my eye.<br />Photography, places and the details in between.</p></div><div className="project-grid">{projects.map((project) => <article className="project" key={project.number}><img src={project.image} alt="" /><div className="project-info"><h3>{project.title}</h3><span>{project.number}</span></div><Eyebrow>{project.type}</Eyebrow></article>)}</div><div className="work-foot"><Eyebrow>Motion work</Eyebrow><span>Film projects &amp; links coming soon</span></div></section>
    <section className="services shell section"><Eyebrow>03 / What I do</Eyebrow><h2>From shot to story.</h2><div className="service-list">{services.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></section>
    <section className="package-area" id="packages"><div className="shell section packages"><div className="section-heading"><div><Eyebrow>04 / Packages</Eyebrow><h2>Your vision. My craft.</h2></div><p>A starting point for your project.<br />Package scope and prices to be confirmed.</p></div><div className="package-grid">{packages.map((item, index) => <article className={`package-card ${index === 2 ? 'featured' : ''}`} key={item.title}><Eyebrow>{item.label}</Eyebrow><h3>{item.title}</h3><p>{item.intro}</p><strong>Custom quote</strong><Eyebrow>Price to be added</Eyebrow><ul>{item.items.map((entry) => <li key={entry}>{entry}</li>)}</ul><Eyebrow>Sample scope · to be confirmed</Eyebrow><a href="#contact">Discuss this package <Arrow /></a></article>)}</div><p className="package-note">Have something different in mind? Let&apos;s build a package around your project.</p></div></section>
    <section className="process shell section"><Eyebrow>05 / The process</Eyebrow><h2>Good work starts<br />with a conversation.</h2><div className="process-grid">{['Share the vision|Tell me your idea, references, timeline and what you need.', 'Make a plan|We shape the creative approach, scope and quote together.', 'Bring it to life|From the shoot to the edit, we build a story with intention.'].map((item, index) => { const [title, text] = item.split('|'); return <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article> })}</div></section>
    <section className="details shell section"><div className="details-faq"><Eyebrow>06 / The details</Eyebrow><h2>Before we create.</h2>{faqs.map(([question, answer]) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div><aside className="policy-card"><Eyebrow>Project policies</Eyebrow><Eyebrow>Draft · details to be updated</Eyebrow><h3>Booking &amp; payment</h3><p>Deposit, payment schedule, cancellation and rescheduling terms: to be confirmed.</p><h3>Delivery &amp; revisions</h3><p>Turnaround, included revisions and final file formats: to be agreed per project.</p><h3>Usage &amp; credits</h3><p>Licensing, music rights, ownership and portfolio usage: to be confirmed in writing.</p><h3>Privacy &amp; cookies</h3><p>Privacy notice, enquiry-data handling and any cookie consent: to be finalised before launch.</p><small>These are placeholders, not final legal terms.</small></aside></section>
    <section className="contact" id="contact"><div className="shell"><Eyebrow>Have a story in mind?</Eyebrow><h2>Let&apos;s make it real.</h2><div className="contact-links"><a href="mailto:tanishk2300@gmail.com"><Eyebrow>Start a conversation</Eyebrow>tanishk2300@gmail.com <Arrow /></a><a href="https://instagram.com/07_pbx" target="_blank" rel="noreferrer"><Eyebrow>Find me on Instagram</Eyebrow>@07_pbx <Arrow /></a></div><p>Tell me about your project, your timeline and the feeling you want to create.</p></div></section>
    <footer className="shell"><span>© Tanishk Jangid. All rights reserved.</span><div><a href="#top">Privacy</a><a href="#top">Terms of service</a><a href="#top">Cancellation</a></div><a href="#top">Back to top ↑</a></footer>
  </main>
}
