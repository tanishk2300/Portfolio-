import './PortfolioPages.css'

const media = import.meta.env.BASE_URL + 'work/'
const email = 'tanishk2300@gmail.com'
const pages = { work: 'Work', about: 'About', packages: 'Packages' }

export function PageHeader({ page }: { page: keyof typeof pages }) {
  return <header className="page-header shell">
    <a className="brand" href="#top" aria-label="Tanishk Jangid — Home">TANISHK JANGID<sup>®</sup></a>
    <nav aria-label="Primary navigation">
      {Object.entries(pages).map(([key, label]) =>
        <a key={key} href={'#' + key} aria-current={key === page ? 'page' : undefined}>{label}</a>)}
    </nav>
    <a className="page-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
  </header>
}

export function PageFooter() {
  return <footer className="page-footer shell">
    <a href="#top">← Home</a>
    <a href={'mailto:' + email}>{email}</a>
    <a href="https://instagram.com/07_pbx" target="_blank" rel="noreferrer">Instagram ↗</a>
  </footer>
}

export function About() {
  return <div className="shell">
    <section className="profile-intro">
      <img src={media + 'portrait.webp'} alt="Tanishk Jangid in profile, wearing sunglasses" />
      <div>
        <p className="page-label">About the filmmaker</p>
        <h1>Tanishk<br />Jangid</h1>
        <p className="profile-role">Cinematographer &amp; editor</p>
        <p className="profile-bio">I’m Tanishk. I shoot and edit short films, and I take photographs in between. Walking across campus, I’m usually the one who stops to see where the light falls.</p>
        <a className="page-link" href="#work">View selected work <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <section className="field-note">
      <div>
        <p className="page-label">Behind the frame &nbsp; / &nbsp; By the fire</p>
        <h2>Watch his hands.</h2>
        <p>What caught my eye was the fire. What kept me there was the way he held his hands above it.</p>
        <p>That’s how I edit, too. I look for a small gesture that tells you how someone feels. Sometimes the whole cut comes down to giving it another second.</p>
      </div>
      <figure>
        <img loading="lazy" src={media + 'fire.webp'} alt="A man warming his hands in the firelight" />
        <img loading="lazy" src={media + 'thumbs/firelight.webp'} alt="Detail of the firelight on his face" />
      </figure>
    </section>
    <section className="page-invite">
      <h2>Have a film in mind?</h2>
      <a className="page-link" href="#packages">Explore packages <span aria-hidden="true">→</span></a>
    </section>
  </div>
}

// Keep the home summaries and the full service guide in the same order.
export const packages = [
  {
    label: '01 / Capture', title: 'The First Frame', service: 'Cinematography',
    intro: 'For ideas waiting to become something you can feel.',
    items: ['Creative listening & planning', 'Cinematic capture', 'Footage shaped for the edit'],
    image: 'hills', alt: 'A hillside town framed by trees',
    brief: 'You have an editor and need someone behind the camera.',
    scope: ['Shot list and visual references', 'Location shoot', 'Organised footage for your editor'],
  },
  {
    label: '02 / Shape', title: 'The Rhythm', service: 'Editing',
    intro: 'For raw moments that need a heartbeat, a pace and a home.',
    items: ['Thoughtful footage review', 'Emotion-led edit', 'Colour, sound & final polish'],
    image: 'palace', alt: 'Windows of Hawa Mahal lit up at dusk',
    brief: 'You’ve finished shooting and want a film cut from your footage.',
    scope: ['Footage review and selects', 'Picture edit, colour and sound', 'Final export for your platform'],
  },
  {
    label: '03 / Create', title: 'The Whole Story', service: 'Shoot + edit',
    intro: 'For films made with one feeling carried from first light to final frame.',
    items: ['Creative direction', 'Cinematography & editing', 'A considered final delivery'],
    image: 'flowers', alt: 'Sunflowers wrapped in dark paper',
    brief: 'You want one person to take the film from the first idea to the final cut.',
    scope: ['Creative direction and planning', 'Cinematography and edit', 'Colour, sound and final exports'],
  },
]

function quoteLink(title: string) {
  const body = `Hi Tanishk,\n\nI’m interested in ${title}.\n\nProject idea:\nLocation or existing footage:\nTarget date:\nFormat and length:\n`
  return 'mailto:' + email + '?subject=' + encodeURIComponent('Project enquiry — ' + title) + '&body=' + encodeURIComponent(body)
}

export function Packages() {
  return <div className="shell">
    <header className="services-intro">
      <h1>Packages</h1>
      <p>Tell me where you are with your film. I’ll quote for the work you need.</p>
    </header>
    <section className="services" aria-label="Compare packages">
      {packages.map((offer, index) => <article className="service" key={offer.title}>
        <img src={media + offer.image + '.webp'} alt={offer.alt} />
        <p className="page-label">0{index + 1} &nbsp; / &nbsp; {offer.service}</p>
        <h2>{offer.title}</h2>
        <p>{offer.brief}</p>
        <ul>{offer.scope.map(item => <li key={item}>{item}</li>)}</ul>
        <a className="page-link" href={quoteLink(offer.title)} aria-label={'Request a quote for ' + offer.title}>
          Request a quote <span aria-hidden="true">↗</span>
        </a>
      </article>)}
    </section>
    <section className="booking">
      <h2>Before you book</h2>
      <div>
        <h3>What shapes the quote?</h3>
        <p>The location, shoot time, amount of footage and number of edits. Send a reference and a target date if you have them.</p>
        <h3>How do we confirm a project?</h3>
        <p>We’ll agree on the scope, dates, payment schedule and usage rights in writing before work starts.</p>
        <h3>Can I ask for different versions?</h3>
        <p>Yes. Let me know where you’ll share the film so we can plan the aspect ratios, cut lengths and revision rounds together.</p>
      </div>
    </section>
    <section className="page-invite">
      <h2>Something else in mind?</h2>
      <a className="page-link" href={'mailto:' + email + '?subject=Custom%20project'}>Discuss a custom project <span aria-hidden="true">↗</span></a>
    </section>
  </div>
}
