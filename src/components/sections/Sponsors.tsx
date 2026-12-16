import { SectionHeading } from '@/components/SectionHeading'
import { Reveal } from '@/components/Reveal'
import { sponsors } from '@/content/site'
import { sponsorTiers, type SponsorTier } from '@/content/archive'
import { cn } from '@/lib/utils'
import { useTone } from '@/theme'

/** Medal colour per tier for the small marker beside each tier name. */
const MEDAL: Record<string, string> = {
  title: 'bg-leaf-500 shadow-[0_0_14px_rgba(93,184,46,0.6)]',
  gold: 'bg-[#d9a929] shadow-[0_0_14px_rgba(217,169,41,0.55)]',
  silver: 'bg-[#aeb7c0] shadow-[0_0_14px_rgba(174,183,192,0.55)]',
  bronze: 'bg-[#c2773a] shadow-[0_0_14px_rgba(194,119,58,0.5)]',
  associate: 'bg-leaf-300 shadow-[0_0_14px_rgba(126,211,72,0.5)]',
}

/** Card height and grid per tier — higher tiers get bigger logos. */
const LAYOUT: Record<string, { grid: string; card: string }> = {
  title: { grid: 'mx-auto max-w-xl grid-cols-1', card: 'h-36 sm:h-44' },
  gold: { grid: 'mx-auto max-w-xl grid-cols-1', card: 'h-32 sm:h-40' },
  silver: { grid: 'mx-auto max-w-3xl grid-cols-1 sm:grid-cols-2', card: 'h-28 sm:h-32' },
  bronze: { grid: 'mx-auto max-w-4xl grid-cols-2 sm:grid-cols-3', card: 'h-24 sm:h-28' },
  associate: { grid: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5', card: 'h-24 sm:h-28' },
}

function Tier({ tier, delay }: { tier: SponsorTier; delay: number }) {
  const { t } = useTone()
  const layout = LAYOUT[tier.id] ?? LAYOUT.associate
  return (
    <Reveal delay={delay} as="section" className="mt-14 first:mt-0 sm:mt-16">
      <h3 className={t('flex items-center justify-center gap-3 font-mono text-xs font-semibold tracking-[0.22em] text-forest-950/70 uppercase', 'flex items-center justify-center gap-3 font-mono text-xs font-semibold tracking-[0.22em] text-white/70 uppercase')}>
        <span aria-hidden className={cn('size-2.5 rounded-full', MEDAL[tier.id])} />
        {tier.label}
      </h3>
      <ul className={cn('mt-6 grid gap-4 sm:gap-5', layout.grid, tier.logos.length === 1 && 'justify-items-stretch')}>
        {tier.logos.map((l) => (
          <li
            key={l.src}
            className={cn(
              t(
                'group flex items-center justify-center rounded-[1.25rem] bg-white p-5 shadow-[0_14px_34px_-22px_rgba(3,16,10,0.3)] ring-1 ring-forest-950/10 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_rgba(63,149,27,0.35)] hover:ring-leaf-600/30 motion-reduce:hover:translate-y-0 sm:p-6',
                'group flex items-center justify-center rounded-[1.25rem] bg-white p-5 shadow-[0_14px_34px_-22px_rgba(0,0,0,0.8)] ring-1 ring-white/10 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_22px_44px_-22px_rgba(93,184,46,0.35)] motion-reduce:hover:translate-y-0 sm:p-6',
              ),
              layout.card,
            )}
          >
            <img src={l.src} alt={l.name} width={l.w} height={l.h} loading="lazy" decoding="async" className="h-full w-full object-contain" />
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

/**
 * Evidence chapter — Sponsors & Partners.
 * Logos grouped by tier (Title → Associate), each tier revealing in turn with Motion Primitives InView.
 */
export function Sponsors() {
  const { t } = useTone()

  return (
    <section id="sponsors" aria-labelledby="sponsors-title" className={t('section-y relative isolate overflow-hidden bg-white text-forest-950', 'section-y relative isolate overflow-hidden bg-forest-950 text-white')}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className={t('absolute top-0 left-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-forest-950/10 to-transparent', 'absolute top-0 left-1/2 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-leaf/40 to-transparent')} />
        <div className="absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-leaf/10 blur-[150px]" />
      </div>
      <div className="container-x">
        <div className="text-center">
          <SectionHeading id="sponsors-title" eyebrow="Sponsors" eyebrowClassName={t('justify-center text-leaf-600', 'justify-center text-leaf-400')} className={t('text-[clamp(2.25rem,7vw,6rem)] text-forest-950', 'text-[clamp(2.25rem,7vw,6rem)] text-white')}>
            {sponsors.title}
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className={t('mx-auto mt-6 max-w-2xl text-lg leading-[1.7] text-forest-950/70 sm:text-xl', 'mx-auto mt-6 max-w-2xl text-lg leading-[1.7] text-white/75 sm:text-xl')}>{sponsors.body}</p>
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-20">
          {sponsorTiers.map((tier, i) => (
            <Tier key={tier.id} tier={tier} delay={Math.min(i, 2) * 0.06} />
          ))}
        </div>
      </div>
    </section>
  )
}
