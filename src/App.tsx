import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { SiteFooter } from '@/components/arc/blocks/site-footer/site-footer'
import { Accordion } from '@/components/bencho/image-accordion/Accordion'
import { SplitFlap } from '@/components/motion/split-flap'
import { HalftoneDots } from '@/components/ui/halftone-dots'
import { TextReveal } from '@/components/ui/text-reveal'
import { board, fizzRunners, image, socials } from './studio'

const ElasticMesh = lazy(() => import('@/components/elastic-mesh').then((m) => ({ default: m.ElasticMesh })))
const NextGame = lazy(() => import('./NextGame'))
const IdeaChart = lazy(() => import('./IdeaChart'))
const MobileMenu = lazy(() => import('./MobileMenu'))

const nav = [
  { label: 'Games', href: '#games' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const shots = [
  { src: image('safehouse.webp'), alt: 'A van’s headlights light the road towards a building at dusk.' },
  { src: image('chase.webp'), alt: 'A white van speeds down a desert highway at sunset with a truck behind it.' },
  { src: image('forest.webp'), alt: 'The van drives through pine forest with mountains behind.' },
  { src: image('desert.webp'), alt: 'A dark truck rams the side of the van on a desert road.' },
]

function Mark() {
  return (
    <svg className="mark" viewBox="339 302 541 433" aria-hidden="true">
      <path fill="currentColor" d="M444 302H748C822 302 878 362 878 435C878 500 830 555 767 564L880 735H732L628 505L500 735H339L518 489H688Q706 489 716 473L745 424Q747 418 742 418H548ZM628 505L617 560H635ZM613 577H637L643 627H603ZM597 652H647L658 735H579Z" />
    </svg>
  )
}

function Chevron() {
  return (
    <span className="t-learn-chevron" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" />
        <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" />
      </svg>
    </span>
  )
}

function LinkButton({ href, children }: { href: string; children: ReactNode }) {
  return <a className="button t-press t-learn" href={href}>{children}<Chevron /></a>
}

/** If an effect fails to load or start, the rest of the page carries on without it. */
class Optional extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback ?? null : <Suspense>{this.props.children}</Suspense> }
}

/** Mounts its children the first time it comes near the screen. */
function WhenNear({ className, children, fallback, label }: { className: string; label?: string; children: ReactNode; fallback?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setNear(true)
      observer.disconnect()
    }, { rootMargin: '300px' })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={className} role={label && 'img'} aria-label={label}>{near && <Optional fallback={fallback}>{children}</Optional>}</div>
}

export function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top"><Mark />Run Away Concepts</a>
        <nav className="wide-nav" aria-label="Main">
          {nav.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="small-nav"><Optional><MobileMenu links={nav} /></Optional></div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-art"><HalftoneDots src={image('logo.svg')} gradient={['#ff3b30', '#e10600']} accent="#ffffff" displace className="dots" /></div>
          <div className="hero-text">
            <h1 className="t-stagger-line">We make games.</h1>
            <p className="t-stagger-line t-stagger-line--2">Some are good ideas. Some get out of hand.</p>
          </div>
        </section>

        <section className="games" id="games">
          <div className="games-head">
            <h2>Games</h2>
            <div className="board">
              {board.map((row, i) => (
                <div className="board-row" key={row.name}>
                  <SplitFlap value={row.name} length={12} initialValue="" delay={0.4 + i * 0.15} tileClassName="tile" />
                  <SplitFlap value={row.status} length={5} initialValue="" delay={0.7 + i * 0.15} tileClassName="tile tile-status" />
                </div>
              ))}
            </div>
          </div>

          <div className="game-list">
            <article className="game">
              <WhenNear className="game-art cover-art" fallback={<img src={image('key-art.webp')} alt="Fizz Runners" />}>
                <ElasticMesh image={image('key-art.webp')} borderRadius={0} tilt={0} shading={0.35} pull={0.5} wobble={6} />
              </WhenNear>
              <h3>Fizz Runners</h3>
              <p>A co-op road trip that goes wrong. In alpha on Roblox.</p>
              <LinkButton href={fizzRunners}>Play on Roblox</LinkButton>
            </article>
            <article className="game">
              <WhenNear className="game-art next-art"><NextGame /></WhenNear>
              <h3>The next one</h3>
              <p>We’re not ready to show it yet.</p>
            </article>
          </div>

          <Accordion pictures={shots} />
        </section>

        <section className="about" id="about">
          <h2>About</h2>
          <TextReveal className="statement" text="Run Away Concepts is a small studio making games for Roblox. Fizz Runners is our first. There are more on the way." />
          <figure>
            <figcaption>
              <strong>How our ideas usually go</strong>
              <span className="key"><i className="key-good" />Good idea</span>
              <span className="key"><i className="key-wild" />Out of hand</span>
            </figcaption>
            <WhenNear className="chart-box" label="A joke chart: as time passes, how good the idea was slowly falls while how out of hand it got shoots up."><IdeaChart /></WhenNear>
          </figure>
        </section>

        <section className="contact" id="contact">
          <h2>Get in touch</h2>
          <p>Our Roblox community is the best place to reach us. Bug reports, questions and bad ideas are all welcome.</p>
          <div className="socials">
            {socials.map((s) => <LinkButton key={s.href} href={s.href}>{s.label}</LinkButton>)}
          </div>
        </section>
      </main>

      <SiteFooter
        className="site-footer"
        brand={{ name: 'Run Away Concepts', href: '#top', mark: <Mark /> }}
        tagline="We make games."
        columns={[
          { title: 'Games', links: [{ label: 'Fizz Runners', href: fizzRunners }] },
          { title: 'Studio', links: nav.slice(1) },
          { title: 'Follow', links: socials },
        ]}
        legal={[]}
        socials={[]}
        newsletter={null}
        status={null}
      />
    </>
  )
}
