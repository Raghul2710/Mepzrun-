import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/SectionHeading'
import { Reveal } from '@/components/Reveal'
import { InfiniteSlider } from '@/components/ui/infinite-slider'
import { ProgressiveBlur } from '@/components/ui/progressive-blur'
import { sponsors } from '@/content/site'
import { sponsorTiers } from '@/content/archive'
import { cn } from '@/lib/utils'
import { useTone } from '@/theme'

/** Medal colour per tier for the small marker beside each tier name. */
const MEDAL: Record<string, string> = {
  title: 'bg-leaf shadow-[0_0_12px_rgba(93,184,46,0.6)]',
  gold: 'bg-[#d9a929] shadow-[0_0_12px_rgba(217,169,41,0.55)]',
  silver: 'bg-[#aeb7c0] shadow-[0_0_12px_rgba(174,183,192,0.55)]',
  bronze: 'bg-[#c2773a] shadow-[0_0_12px_rgba(194,119,58,0.5)]',
  associate: 'bg-leaf-300 shadow-[0_0_12px_rgba(126,211,72,0.5)]',
}

/** Singular tier names for the label on each card. */
const TIER_LABEL: Record<string, string> = {
  title: 'Title Sponsor',
  gold: 'Gold Sponsor',
  silver: 'Silver Sponsor',
  bronze: 'Bronze Sponsor',
  associate: 'Associate Sponsor',
}

const FILTERS = [{ id: 'all', label: 'All' }, ...sponsorTiers.map((t) => ({ id: t.id, label: TIER_LABEL[t.id] }))]

const logos = sponsorTiers.flatMap((tier) => tier.logos.map((l) => ({ ...l, tier: tier.id })))

function Card({ logo }: { logo: (typeof logos)[number] }) {
  const { t } = useTone()
  const wide = logo.tier === 'title' // the two-logo Rela lockup needs more room
  return (
    <figure
      className={cn(
        t(
          'group flex shrink-0 flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[0_14px_34px_-22px_rgba(3,16,10,0.3)] ring-1 ring-forest-950/10 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_rgba(63,149,27,0.35)] hover:ring-leaf-600/30 motion-reduce:hover:translate-y-0',
          'group flex shrink-0 flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[0_14px_34px_-22px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_rgba(93,184,46,0.35)] motion-reduce:hover:translate-y-0',
        ),
        wide ? 'w-[19rem] sm:w-[26rem]' : 'w-[15rem] sm:w-[18rem]',
      )}
    >
      <div className="flex h-28 items-center justify-center p-5 sm:h-32 sm:p-6">
        <img src={logo.src} alt={logo.name} width={logo.w} height={logo.h} loading="lazy" decoding="async" className="h-full w-full object-contain" />
      </div>
      <figcaption className="flex items-center justify-center gap-2 border-t border-forest-950/8 px-4 py-2.5 font-mono text-[0.65rem] font-semibold tracking-[0.2em] text-forest-950/65 uppercase">
        <span aria-hidden className={cn('size-2 rounded-full', MEDAL[logo.tier])} />
        {TIER_LABEL[logo.tier]}
      </figcaption>
    </figure>
  )
}

/**
 * Evidence chapter — Sponsors & Partners.
 * Every logo, labelled with its tier (Title → Associate), runs in a Motion Primitives InfiniteSlider
 * that slows on hover, framed by Motion Primitives ProgressiveBlur edges. Reduced motion: a static wrapped grid.
 */
export function Sponsors() {
  const { t } = useTone()
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? logos : logos.filter((l) => l.tier === filter)
  const strip = useRef<HTMLDivElement>(null)

  // Phones: keep the selected tab in view in the scrolling tab row without moving the page.
  useEffect(() => {
    const el = strip.current
    const tab = el?.querySelector<HTMLElement>('[aria-selected="true"]')
    if (!el || !tab || el.scrollWidth <= el.clientWidth) return
    el.scrollTo({ left: tab.offsetLeft - (el.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
  }, [filter, reduce])

  return (
    <section id="sponsors" aria-labelledby="sponsors-title" className={t('section-y relative isolate overflow-hidden bg-white text-forest-950', 'section-y relative isolate overflow-hidden bg-forest-950 text-white')}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className={t('absolute top-0 left-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-forest-950/10 to-transparent', 'absolute top-0 left-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-leaf/40 to-transparent')} />
        <div className="absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-leaf/10 blur-[150px]" />
      </div>
      <div className="container-x text-center">
        <SectionHeading id="sponsors-title" eyebrow="Sponsors" eyebrowClassName={t('justify-center text-leaf-600', 'justify-center text-leaf-400')} className={t('text-[clamp(2.25rem,7vw,6rem)] text-forest-950', 'text-[clamp(2.25rem,7vw,6rem)] text-white')}>
          {sponsors.title}
        </SectionHeading>
        <Reveal delay={0.1}>
          <p className={t('mx-auto mt-6 max-w-2xl text-lg leading-[1.7] text-forest-950/70 sm:text-xl', 'mx-auto mt-6 max-w-2xl text-lg leading-[1.7] text-white/75 sm:text-xl')}>{sponsors.body}</p>
        </Reveal>
      </div>

      {/* Tier filter */}
      <Reveal delay={0.12} className="mt-12 sm:mt-14">
        <div
          ref={strip}
          role="tablist"
          aria-label="Filter sponsors by tier"
          className="relative flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {FILTERS.map((f) => {
            const on = f.id === filter
            const count = f.id === 'all' ? logos.length : logos.filter((l) => l.tier === f.id).length
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                id={`sponsor-tab-${f.id}`}
                aria-selected={on}
                aria-controls="sponsor-panel"
                onClick={() => setFilter(f.id)}
                className={cn(
                  'relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf-500',
                  on
                    ? 'border-transparent text-white'
                    : t('border-forest-950/12 bg-white text-forest-950/75 hover:border-leaf-600/40 hover:text-forest-950', 'border-white/15 bg-white/5 text-white/80 hover:border-leaf-400/50 hover:text-white'),
                )}
              >
                {on && (
                  <motion.span
                    layoutId="sponsor-pill"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-forest-900 ring-1 ring-leaf-400/40"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                {f.id !== 'all' && <span aria-hidden className={cn('relative size-2 rounded-full', MEDAL[f.id])} />}
                <span className="relative">{f.label}</span>
                <span className={cn('relative font-mono text-xs', on ? 'text-white/60' : 'opacity-50')}>{count}</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <div id="sponsor-panel" role="tabpanel" aria-labelledby={`sponsor-tab-${filter}`} className="relative mt-8 sm:mt-10">
        <AnimatePresence mode="wait" initial={false}>
          {filter === 'all' && !reduce ? (
            <motion.div key="all" className="relative" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <InfiniteSlider gap={24} speed={45} speedOnHover={12} className="-my-10 py-16">
                {logos.map((l) => (
                  <Card key={l.src} logo={l} />
                ))}
              </InfiniteSlider>
              <ProgressiveBlur className="pointer-events-none absolute top-0 left-0 h-full w-16 sm:w-48" direction="left" blurIntensity={1} />
              <ProgressiveBlur className="pointer-events-none absolute top-0 right-0 h-full w-16 sm:w-48" direction="right" blurIntensity={1} />
              <div aria-hidden className={t('pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white sm:w-24', 'pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-forest-950 sm:w-24')} />
              <div aria-hidden className={t('pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white sm:w-24', 'pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-forest-950 sm:w-24')} />
            </motion.div>
          ) : (
            <motion.ul
              key={filter}
              className="container-x flex flex-wrap justify-center gap-5 py-6"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: reduce ? 0 : 0.06 } } }}
            >
              {shown.map((l) => (
                <motion.li key={l.src} variants={{ hidden: { opacity: 0, y: reduce ? 0 : 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}>
                  <Card logo={l} />
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
