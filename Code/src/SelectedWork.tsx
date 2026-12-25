import { useEffect, useLayoutEffect, useRef, useState, type TouchEvent } from 'react'
import './SelectedWork.css'

const media = import.meta.env.BASE_URL + 'work/'
const photos = {
  fort: 'Golden stone walls of a hillside fort',
  tree: 'Sunlight through the canopy above a red brick building',
  fire: 'A man warming his hands by a fire at night',
  portrait: 'Black and white profile of Tanishk in sunglasses',
  garden: 'Painted figures holding hands in a garden',
  camera: 'A hand holding a phone against a black backdrop',
  gate: 'A white gateway set into the fort wall',
  flowers: 'Two sunflowers wrapped in black paper',
  palace: 'The illuminated façade of Hawa Mahal at dusk',
  hills: 'Sunlit houses on a ridge beneath misty mountains',
  lamps: 'Globe lamps and hanging flowers beside a garden path',
}
type Photo = keyof typeof photos
const sequence = Object.keys(photos) as Photo[]
const projects = [
  { title: 'The golden hour', photo: 'fort', category: 'Architecture', description: 'The last stretch of sunlight moves across the stone walls of the fort.', tags: ['Amber stone', 'Dusk'] },
  { title: 'Where the light stayed', photo: 'tree', category: 'Light & place', description: 'A break in the canopy brings a quiet courtyard into focus.', tags: ['Natural light', 'Courtyard'] },
  { title: 'By the fire', photo: 'fire', category: 'Documentary', description: 'A man leans closer to the flames. For a moment, his face fills the dark.', tags: ['Firelight', 'Portrait'] },
] as const

// Detail crops open their full composition in the viewer.
const strips = [
  [['lamps','pots'], ['portrait'], ['hills'], ['fire','firelight'], ['flowers'], ['garden'], ['fort','watchtower']],
  [['garden','blue'], ['palace'], ['campus'], ['tree'], ['camera']],
  [['palace','arches'], ['fort'], ['lamps'], ['garden','hands'], ['fire'], ['gate'], ['tree','sunburst']],
] as const

function Chevron({ back = false }: { back?: boolean }) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const narrow = matchMedia('(max-width: 880px)')

function useSwipe(move: (direction: number) => void) {
  const start = useRef<React.Touch | null>(null)
  return {
    onTouchStart(event: TouchEvent) {
      start.current = event.touches.length === 1 ? event.touches[0] : null
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return
      const dx = event.changedTouches[0].clientX - start.current.clientX
      const dy = event.changedTouches[0].clientY - start.current.clientY
      start.current = null
      if (Math.abs(dx) > 44 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx < 0 ? 1 : -1)
    },
  }
}

function CampusLoop({ suspended }: { suspended: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(reducedMotion.matches)
  const progress = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    function pauseForMotionPreference() {
      if (reducedMotion.matches) setPaused(true)
    }
    reducedMotion.addEventListener('change', pauseForMotionPreference)
    return () => reducedMotion.removeEventListener('change', pauseForMotionPreference)
  }, [])

  useEffect(() => {
    const clip = video.current!
    if (paused || suspended) {
      clip.pause()
      return
    }
    let visible = false
    function updatePlayback() {
      if (visible && !document.hidden) clip.play().catch(() => setPlaying(false))
      else clip.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.1
      updatePlayback()
    }, { threshold: 0.1 })
    observer.observe(clip)
    document.addEventListener('visibilitychange', updatePlayback)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updatePlayback)
    }
  }, [paused, suspended])

  function toggle() {
    const clip = video.current!
    setPaused(!clip.paused)
    if (clip.paused) clip.play().catch(() => setPlaying(false))
    else clip.pause()
  }

  return <div className="campus-loop">
    <video ref={video} loop muted playsInline preload="none" poster={media + 'thumbs/campus.webp'} src={media + 'IMG_4098.mp4'}
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onTimeUpdate={({ currentTarget: clip }) => {
        if (!progress.current || !clip.duration) return
        // Jump straight to the start when the film loops.
        progress.current.style.transitionDuration = clip.currentTime < .3 ? '0s' : ''
        progress.current.style.transform = `scaleX(${clip.currentTime / clip.duration})`
      }}
      aria-label="A student walks across a sunlit campus courtyard" />
    <span className="loop-progress" aria-hidden="true"><span ref={progress} /></span>
    <button type="button" className="work-control" aria-label={playing ? 'Pause preview' : 'Play preview'} onClick={toggle}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d={playing ? 'M3 2h3v12H3zM10 2h3v12h-3z' : 'M3 1l11 7-11 7z'}/>
      </svg>
    </button>
  </div>
}

function PhotoViewer({ initial, close }: { initial: Photo, close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(sequence.indexOf(initial))
  const [direction, setDirection] = useState(0)
  const current = sequence[index]
  function step(direction: number) {
    setDirection(direction)
    setIndex(i => (i + direction + sequence.length) % sequence.length)
  }
  const swipe = useSwipe(step)
  function dismiss() {
    const viewer = dialog.current!
    if (reducedMotion.matches) return close()
    if (viewer.classList.contains('closing')) return
    viewer.classList.add('closing')
    viewer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-out', fill: 'forwards' }).onfinish = close
  }
  useLayoutEffect(() => {
    const viewer = dialog.current!
    viewer.showModal()
    return () => viewer.close()
  }, [])

  return <dialog className="photo-viewer" ref={dialog} aria-label="Selected photographs" {...swipe}
    onCancel={event => { event.preventDefault(); dismiss() }} onClick={event => { if (event.target === dialog.current) dismiss() }}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }}>
    <button type="button" className="work-control viewer-close" aria-label="Close photograph" onClick={dismiss}>×</button>
    <button type="button" className="work-control viewer-prev" aria-label="Previous photograph" onClick={() => step(-1)}><Chevron back /></button>
    <figure data-direction={direction}>
      <img key={current} src={media + current + '.webp'} alt={photos[current]} onLoad={event => event.currentTarget.classList.add('ready')} />
      <figcaption aria-live="polite">{photos[current]}</figcaption>
    </figure>
    <button type="button" className="work-control viewer-next" aria-label="Next photograph" onClick={() => step(1)}><Chevron /></button>
  </dialog>
}

function ProjectCarousel({ open, standalone }: { open: (photo: Photo) => void; standalone: boolean }) {
  const [center, setCenter] = useState(1)
  const track = useRef<HTMLDivElement>(null)
  const direction = useRef(0)
  const [mobile, setMobile] = useState(narrow.matches)
  useEffect(() => {
    const update = () => setMobile(narrow.matches)
    narrow.addEventListener('change', update)
    return () => narrow.removeEventListener('change', update)
  }, [])

  function move(by: number) {
    direction.current = by
    setCenter(i => (i + by + projects.length) % projects.length)
  }
  const swipe = useSwipe(move)

  useLayoutEffect(() => {
    const row = track.current!
    if (!direction.current || reducedMotion.matches) return
    const distance = row.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap)
    const slide = row.animate([
      { transform: 'translateX(' + direction.current * distance + 'px)' },
      { transform: 'translateX(0)' },
    ], { duration: 540, easing: 'cubic-bezier(.22,1,.36,1)' })
    return () => slide.cancel()
  }, [center])

  return <div className="work-carousel" role="group" aria-label="Featured projects">
    <button type="button" aria-label="Previous project" className="work-control" onClick={() => move(-1)}><Chevron back /></button>
    <div className="work-window" {...swipe}>
      <div ref={track} className="work-cards">
        {/* A spare card at each end keeps the strip filled while it wraps. */}
        {[-2, -1, 0, 1, 2].map(offset => {
          const index = (center + offset + projects.length) % projects.length
          const project = projects[index]
          const spare = Math.abs(offset) === 2
          const hidden = spare || (mobile && offset !== 0)
          return <button type="button" key={spare ? offset : project.photo} className="work-card"
            inert={hidden} aria-hidden={hidden} onClick={() => open(project.photo)} aria-label={'View ' + project.title}>
            <span className="work-count">0{index + 1} / 03</span>
            <span className="work-open" aria-hidden="true">↗</span>
            <img src={media + 'thumbs/' + project.photo + '.webp'} alt="" />
            <span className="work-title">{project.title}</span>
            <span className="work-category">{project.category}</span>
            <span className="work-description">{project.description}</span>
            {!standalone && <span className="work-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</span>}
          </button>
        })}
      </div>
    </div>
    <span className="sr-only" aria-live="polite">{projects[center].title}</span>
    <button type="button" aria-label="Next project" className="work-control" onClick={() => move(1)}><Chevron /></button>
  </div>
}

export function SelectedWork({ standalone = false }: { standalone?: boolean }) {
  const [opened, setOpened] = useState<Photo | null>(null)
  const Heading = standalone ? 'h1' : 'h2'
  const heading = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    if (standalone) {
      const oldTitle = document.title
      document.title = "Selected Work — Tanishk Jangid"
      heading.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
      return () => { document.title = oldTitle }
    }
  }, [standalone])

  return <section className="selected-work" id="selected-work" aria-labelledby="gallery-title">
    <header className="work-intro">
      {standalone ? <>
        <Heading id="gallery-title" ref={heading} tabIndex={-1}>
          <span>Selected</span>{' '}<span>work</span>
        </Heading>
        <p>The stories I find in changing light.</p>
      </> : <>
        <p className="work-chip">Selected work</p>
        <Heading id="gallery-title" ref={heading} tabIndex={-1}>
          <span>The <em>stories</em> I find</span>{' '}
          <span>in <em>changing light.</em></span>
        </Heading>
        <p>I look for the moment light changes a scene.<br />Sometimes it lasts an hour. Sometimes it’s gone in a second.</p>
      </>}
    </header>
    <ProjectCarousel open={setOpened} standalone={standalone} />
    <div className="work-reel">
      {strips.map((row, rowIndex) => <div key={rowIndex} className="work-strip">
        {row.map(([photo, crop = photo]) => photo === 'campus' ? <CampusLoop key={photo} suspended={!!opened} /> :
          <button type="button" key={crop} onClick={() => setOpened(photo)}>
            <img loading="lazy" src={media + 'thumbs/' + crop + '.webp'} alt={photos[photo]} />
          </button>)}
      </div>)}
    </div>
    {opened && <PhotoViewer initial={opened} close={() => setOpened(null)} />}
  </section>
}
