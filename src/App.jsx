import { useEffect, useRef, useState } from 'react'
import Scene from './Scene'
import { profile, stats, ticker, skills, projects, agentRun, experience, education } from './data'

const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Sets --p (0 to 1) on an element as it scrolls through the screen
function useProgress(onChange) {
  const ref = useRef()
  useEffect(() => {
    const update = () => {
      const el = ref.current
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      el.style.setProperty('--p', p)
      onChange?.(p)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return ref
}

// Button that leans toward the mouse
function Magnet({ href, children, className = '' }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`
  }
  return <a className={`btn ${className}`} href={href} onPointerMove={still ? undefined : move} onPointerLeave={(e) => (e.currentTarget.style.translate = '')}>{children}</a>
}

function Hero() {
  const ref = useProgress()
  const [role, setRole] = useState(0)
  useEffect(() => {
    if (still) return
    const id = setInterval(() => setRole((r) => (r + 1) % profile.roles.length), 2400)
    return () => clearInterval(id)
  }, [])
  return (
    <header className="hero" ref={ref}>
      <Scene />
      <h1 aria-label={profile.name}>
        {profile.name.split(' ')[0].split('').map((c, i) => <span aria-hidden="true" style={{ '--i': i }} key={i}>{c}</span>)}
      </h1>
      <img className="me" src="./me.webp" alt={profile.name} />
      <div className="heroText">
        <p className="role" key={role}>{profile.roles[role]}</p>
        <p>{profile.tagline}</p>
        <Magnet href="#projects">See my projects</Magnet>
        <Magnet href={profile.linkedin} className="ghost">Connect on LinkedIn</Magnet>
      </div>
      <dl>{stats.map(([v, s, l]) => <div key={l}><dt>{v}{s}</dt><dd>{l}</dd></div>)}</dl>
    </header>
  )
}

// Scrolling drives the agent through its investigation
function AgentRun() {
  const [n, setN] = useState(1)
  const ref = useProgress((p) => setN(1 + Math.round(p * (agentRun.length - 1))))
  return (
    <section id="agents" className="run" ref={ref}>
      <div className="stick">
        <div>
          <h2>Watch an agent handle an alert</h2>
          <p>Scroll to move it forward. This is a simulation of my NOC lab.</p>
          <div className="terminal">{agentRun.map(([k, line], i) => <p key={line} className={`${k} ${i < n || still ? 'on' : ''}`}>{line}</p>)}</div>
        </div>
        <img src="./agentic-ai.gif" alt="Agent loop: goal, plan, act, observe, reflect" />
      </div>
    </section>
  )
}

// Vertical scroll moves the projects sideways
function Projects() {
  const ref = useProgress()
  return (
    <section id="projects" className="rail" ref={ref}>
      <div className="stick">
        <h2>Projects</h2>
        <div className="track">{projects.map((p) => (
          <article key={p.name}>
            <img src={`./${p.gif}`} alt="" />
            <div><h3>{p.name}</h3><p>{p.text}</p><p className="meta">{p.tag}. {p.stack}</p></div>
          </article>
        ))}</div>
      </div>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(0)
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--x', e.clientX + 'px')
      document.documentElement.style.setProperty('--y', e.clientY + 'px')
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <>
      <div className="glow" />
      <nav>
        <a href="#top"><b>{profile.name}</b></a>
        <div><a href="#agents">Agents</a><a href="#projects">Projects</a><a href="#journey">Journey</a></div>
      </nav>
      <main id="top">
        <Hero />
        <div className="ticker" aria-hidden="true"><div>{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}</span>)}</div></div>
        <AgentRun />
        <Projects />
        <section className="skills">
          <h2>What I work with</h2>
          <ul>{skills.map(([k, v], i) => (
            <li key={k} className={open === i ? 'on' : ''}>
              <button onClick={() => setOpen(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)} aria-expanded={open === i}>{k}</button>
              <p>{v}</p>
            </li>
          ))}</ul>
          <img className="wide" src="./cloud-devops.gif" alt="Cloud and DevOps lifecycle" loading="lazy" />
        </section>
        <section id="journey" className="journey">
          <figure><img src="./me-outdoor.webp" alt={`${profile.name} outdoors`} loading="lazy" /></figure>
          <div>
            <h2>From help desk to AI agents</h2>
            <ol>{experience.map(([when, role, org, what]) => <li key={when}><h3>{role}</h3><p className="meta">{org}, {when}</p><p>{what}</p></li>)}</ol>
            <p className="meta">{education.join(' / ')}</p>
          </div>
        </section>
        <footer>
          <h2>Let's build an agent together.</h2>
          <Magnet href={profile.linkedin}>Connect on LinkedIn</Magnet>
          <Magnet href={profile.github} className="ghost">Browse my GitHub</Magnet>
        </footer>
      </main>
    </>
  )
}
