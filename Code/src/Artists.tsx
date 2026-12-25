import { useEffect, useRef, useState } from 'react'
import './Artists.css'

// Numbers refer only to the 4×4 concept sheet. Real portraits replace it as a set.
type Portrait = number | { src: string; name: string }
const samples = [[4, 5, 6, 7], [0], [1], [8, 9, 10, 11], [2], [12, 13, 14, 15], [3]]
const files = import.meta.glob<string>('./artists/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true, query: '?url', import: 'default',
})
const portraits = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
  .map(([path, src]) => ({
    src,
    name: path.split('/').pop()!.replace(/\.[^.]+$/, '').replace(/^\d+[ _-]+/, '').replace(/[-_]/g, ' '),
  }))

function groupPortraits(items: Portrait[]): Portrait[][] {
  const result: Portrait[][] = []
  for (let start = 0; start < items.length;) {
    // Leave at least five columns for a scrolling reel, even in a small collection.
    const size = result.length % 2 === 0 && items.length - start >= Math.max(5, 8 - result.length) ? 4 : 1
    result.push(items.slice(start, start + size))
    start += size
  }
  return result
}

const preview = portraits.length === 0
const groups = preview ? samples : groupPortraits(portraits)
const scrollable = groups.length > 4
const duration = groups.length * 2600

export function Artists() {
  const track = useRef<HTMLDivElement>(null)
  const dragged = useRef(false)
  const position = useRef(0)
  const drag = useRef<{ x: number; position: number } | null>(null)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)

  function seek(value: number) {
    position.current = value
    // Two identical sets share a track. The second takes over at the loop point.
    track.current!.style.transform = `translate3d(${-50 * value}%,0,0)`
  }

  useEffect(() => {
    if (!scrollable) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const pauseIfNeeded = () => { if (preference.matches) setPaused(true) }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(track.current!)
    preference.addEventListener('change', pauseIfNeeded)
    return () => {
      preference.removeEventListener('change', pauseIfNeeded)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!scrollable || paused || !visible) return
    let previous = performance.now()
    let frame: number
    function advance(now: number) {
      const elapsed = Math.max(0, Math.min(now - previous, 64))
      previous = now
      seek((position.current + elapsed / duration) % 1)
      frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [paused, visible])

  return <section className={scrollable ? 'artists' : 'artists artists-static'} aria-labelledby="artists-heading">
    {preview && <span className="artist-label">Concept reel</span>}
    <h2 id="artists-heading">Artists</h2>
    <div className="artist-window" role={scrollable ? 'button' : 'img'}
      tabIndex={scrollable ? 0 : undefined}
      aria-label={scrollable ? (paused ? 'Play artist reel' : 'Pause artist reel') : 'Artist portraits'}
      aria-description={preview ? 'Illustrative portraits of fictional artists' : portraits.map(p => p.name).join(', ')}
      onClick={event => {
        if (scrollable && (!dragged.current || event.detail === 0)) setPaused(value => !value)
      }}
      onKeyDown={event => {
        if (!scrollable) return
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          if (!event.repeat) setPaused(value => !value)
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          setPaused(true)
          seek((1 + position.current + (event.key === 'ArrowRight' ? 1 : -1) / groups.length) % 1)
        }
      }}
      onPointerDown={event => {
        if (!scrollable || !event.isPrimary || event.button !== 0) return
        dragged.current = false
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = { x: event.clientX, position: position.current }
      }}
      onPointerMove={event => {
        if (!drag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return
        const dx = drag.current.x - event.clientX
        if (Math.abs(dx) < 5 && !dragged.current) return
        dragged.current = true
        setPaused(true)
        const shift = dx / (track.current!.offsetWidth / 2)
        seek((drag.current.position + shift + 1) % 1)
      }}
      onLostPointerCapture={() => { drag.current = null }}>
      <div ref={track} className="artist-track" aria-hidden="true">
        {(scrollable ? [0, 1] : [0]).map(copy => <div className="artist-set" key={copy}>
          {groups.map((group, index) => <div key={index} className="artist-group">
            {group.map(item => typeof item === 'number'
              ? <span key={item} className="artist-portrait artist-sample" style={{
                  backgroundPosition: `${item % 4 * 100 / 3}% ${Math.floor(item / 4) * 100 / 3}%`,
                }} />
              : <img key={item.src} src={item.src} className="artist-portrait" alt="" draggable={false} />)}
          </div>)}
        </div>)}
      </div>
    </div>
    <p className="artist-statement">
      <span>I wait for the moment you forget the camera is there.</span>{' '}
      <span>In the edit, I give that moment room to breathe.</span>
    </p>
    <a className="artist-enquiry" href="mailto:tanishk2300@gmail.com?subject=Artist%20shoot">Plan a shoot <span aria-hidden="true">↗</span></a>
  </section>
}
