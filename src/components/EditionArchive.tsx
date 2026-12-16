import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { Expand } from 'lucide-react'
import { Lightbox } from '@/components/Lightbox'
import { Reveal } from '@/components/Reveal'
import { editionPhoto, editions } from '@/content/archive'
import { cn } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Photo archive, 1st → 10th Edition (Motion). A scrollable row of edition chips with a shared-layout
 * pill; the justified photo rows below swap per edition with a staggered fade-up. Any photo opens the
 * Lightbox on that edition's set.
 */
export function EditionArchive() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(editions.length - 1) // latest edition first
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const strip = useRef<HTMLDivElement>(null)
  const stripSeen = useInView(strip, { once: true })

  // Keep the selected chip in view in the horizontally scrolling strip (phones), without moving the page.
  useEffect(() => {
    const el = strip.current
    const chip = el?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!stripSeen || !el || !chip || el.scrollWidth <= el.clientWidth) return
    el.scrollTo({ left: chip.offsetLeft - (el.clientWidth - chip.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [active, reduce, stripSeen])

  const ed = editions[active]
  const images = ed.photos.map((p, i) => ({
    src: editionPhoto(p.base).full,
    alt: `MEPZ Run ${ed.year}, ${ed.label} — photo ${i + 1} of ${ed.photos.length}`,
  }))
  const first = editions[0]
  const last = editions[editions.length - 1]

  return (
    <div className="mt-24 lg:mt-32">
      <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow mb-3 text-leaf-300">
            <span aria-hidden className="h-px w-8 bg-current" />
            {first.year} – {last.year}
          </p>
          <h3 id="editions-title" className="headline text-[clamp(1.8rem,3.6vw,3rem)] text-white">
            {first.label} to {last.label}
          </h3>
        </div>
        <p className="font-mono text-xs tracking-widest text-white/55 uppercase" aria-live="polite">
          {ed.label} · {ed.year} · {ed.photos.length} {ed.photos.length === 1 ? 'photo' : 'photos'}
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-8">
        <div
          ref={strip}
          role="tablist"
          aria-labelledby="editions-title"
          className="relative -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {editions.map((e, i) => {
            const on = i === active
            return (
              <button
                key={e.edition}
                type="button"
                role="tab"
                id={`edition-tab-${e.edition}`}
                aria-selected={on}
                aria-controls="edition-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'relative shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-400',
                  on ? 'border-transparent text-forest-950' : 'border-white/15 bg-white/5 text-white/80 hover:border-leaf-400/50 hover:text-white',
                )}
              >
                {on && (
                  <motion.span
                    layoutId="edition-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-leaf-400"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {e.label} <span className={on ? 'text-forest-950/70' : 'text-white/45'}>· {e.year}</span>
                </span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <div id="edition-panel" role="tabpanel" aria-labelledby={`edition-tab-${ed.edition}`} className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={ed.edition}
            className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-center sm:gap-4 sm:[--row:10rem] lg:[--row:12rem] xl:[--row:14rem]"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.05 } } }}
          >
            {ed.photos.map((p, i) => {
              const src = editionPhoto(p.base)
              // Justified rows: each tile's width follows its photo's aspect ratio and rows stretch to fill.
              const ratio = Math.min(Math.max(p.w / p.h, 0.75), 2.2)
              const single = ed.photos.length === 1
              return (
                <motion.li
                  key={p.base}
                  variants={{
                    hidden: { opacity: 0, y: reduce ? 0 : 18 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                  }}
                  // Phones: two-column grid. sm and up: justified flex rows driven by the --flex/--h/--max vars;
                  // the max-width cap stops a lone photo in the last row stretching across the whole width.
                  className={cn(
                    'aspect-[4/3] sm:aspect-auto sm:h-[var(--h)] sm:max-w-[var(--max)] sm:[flex:var(--flex)]',
                    (single || (i === ed.photos.length - 1 && ed.photos.length % 2 === 1)) && 'col-span-2 aspect-[16/10]',
                    single && 'aspect-[4/5]',
                  )}
                  style={
                    (single
                      ? { '--flex': `0 1 calc(var(--row) * 1.7 * ${ratio})`, '--h': 'calc(var(--row) * 1.7)', '--max': '100%' }
                      : { '--flex': `${ratio} 1 calc(var(--row) * ${ratio})`, '--h': 'var(--row)', '--max': `min(100%, calc(var(--row) * ${ratio} * 1.6))` }) as CSSProperties
                  }
                >
                  <button
                    type="button"
                    onClick={() => {
                      setIndex(i)
                      setOpen(true)
                    }}
                    aria-label={`Open ${images[i].alt}`}
                    className="group relative block h-full w-full overflow-hidden rounded-[1.25rem] bg-forest-950 ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-400"
                  >
                    <img
                      src={src.thumb}
                      srcSet={`${src.thumb} 640w, ${src.full} ${p.w}w`}
                      sizes="(min-width: 1024px) 480px, 60vw"
                      alt={images[i].alt}
                      width={p.w}
                      height={p.h}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:group-hover:scale-100"
                    />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span aria-hidden className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Expand className="size-4" />
                    </span>
                  </button>
                </motion.li>
              )
            })}
          </motion.ul>
        </AnimatePresence>
      </div>

      <Lightbox
        images={images}
        index={Math.min(index, images.length - 1)}
        open={open}
        onIndex={setIndex}
        onClose={() => setOpen(false)}
        label={`${ed.label} photos`}
        frameClassName="aspect-[3/2] max-h-[78svh] bg-forest-950"
      />
    </div>
  )
}
