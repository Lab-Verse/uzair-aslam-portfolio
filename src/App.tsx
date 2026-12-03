import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import {
  ArrowUp, ArrowUpRight, Asterisk, ChevronDown, Cloud,
  GraduationCap, Layers3, Menu, Router, X,
} from 'lucide-react'
import { credentials, disciplines, education, experience, navLinks, profile, projects } from './data/content'
import type { Project } from './data/content'
import Reveal from './components/Reveal'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import ProjectArt from './components/ProjectArt'
import useMotionPreference from './components/useMotionPreference'

const disciplineIcons = [Router, Cloud, Layers3]

function Header() {
  const [expanded, setExpanded] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="container nav-shell">
        <a className="brand" href="#top" aria-label={profile.name + ' home'}>
          <span className="brand-mark"><Asterisk size={23} strokeWidth={2.3} /></span>
          <span>Uzair Aslam</span>
        </a>
        <button ref={menuButton} type="button" className="menu-toggle icon-button" aria-controls="navigation" aria-expanded={expanded} aria-label={expanded ? 'Close menu' : 'Open menu'} onClick={() => setExpanded((value) => !value)}>
          {expanded ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="navigation" aria-label="Main navigation" className={expanded ? 'navigation is-open' : 'navigation'}>
          {navLinks.map(({ id, label }) => (
            <a href={'#' + id} key={id} onClick={() => setExpanded(false)}>{label}</a>
          ))}
          <a className="mobile-connect" href="#contact" onClick={() => setExpanded(false)}>Contact <ArrowUpRight size={16} aria-hidden="true" /></a>
        </nav>
        <a className="button button-outline header-connect" href="#contact">Let’s connect <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </header>
  )
}

function SectionTitle({ eyebrow, id, children }: { eyebrow: string; id: string; children: ReactNode }) {
  return (
    <header className="section-title">
      <p className="eyebrow"><span className="signal" aria-hidden="true" />{eyebrow}</p>
      <h2 id={id}>{children}</h2>
    </header>
  )
}

function Tags({ values }: { values: string[] }) {
  return <ul className="tags" aria-label="Technologies and skills">{values.map((value) => <li key={value}>{value}</li>)}</ul>
}

function Work() {
  const reduce = useMotionPreference()
  const dialog = useRef<HTMLDialogElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLButtonElement>(null)
  const [selected, setSelected] = useState<Project>()

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
      close.current?.focus()
    }
  }, [selected])

  const openProject = (event: MouseEvent<HTMLButtonElement>, project: Project) => {
    returnFocus.current = event.currentTarget
    setSelected(project)
  }

  return (
    <section className="section work-section" id="work" tabIndex={-1} aria-labelledby="work-title">
      <div className="container">
        <Reveal className="work-heading">
          <SectionTitle eyebrow="Selected work" id="work-title">Infrastructure projects</SectionTitle>
          <p>Two university projects in cloud provisioning and network automation.</p>
        </Reveal>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08} className="project-reveal">
              <article className={'project project-' + project.id}>
                <ProjectArt variant={project.id} />
                <div className="project-body">
                  <p className="project-meta">{project.affiliation} <span>·</span> {project.period}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <Tags values={project.tags} />
                  <button className="text-link project-link" type="button" onClick={(event) => openProject(event, project)} aria-label={'View case study: ' + project.title}>View case study <span><ArrowUpRight size={18} aria-hidden="true" /></span></button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <dialog className="project-dialog" ref={dialog} aria-labelledby="case-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        onClose={() => {
          setSelected(undefined)
          returnFocus.current?.focus()
        }}
      >
        {selected && (
          <motion.article className="dialog-content" initial={reduce ? false : { y: 14 }} animate={{ y: 0 }} transition={{ duration: reduce ? 0 : 0.25 }}>
            <button className="icon-button dialog-close" type="button" ref={close} aria-label="Close case study" onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
            <p className="eyebrow">{selected.affiliation} · {selected.period}</p>
            <h2 id="case-title">{selected.title}</h2>
            <p className="dialog-summary">{selected.summary}</p>
            <Tags values={selected.tags} />
            {selected.details.map(({ title, text }) => <section className="case-section" key={title}><h3>{title}</h3><p>{text}</p></section>)}
          </motion.article>
        )}
      </dialog>
    </section>
  )
}

function TimelineRow({ entry, index }: { entry: typeof experience[number]; index: number }) {
  const reduce = useMotionPreference()

  return (
    <motion.li
      initial={reduce ? false : { y: 14 }}
      animate={reduce ? { y: 0 } : undefined}
      whileInView={reduce ? undefined : { y: 0 }}
      viewport={{ once: true, amount: 0.32 }}
      transition={{ duration: reduce ? 0 : 0.42, delay: reduce ? 0 : index * 0.065, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="timeline-date"><span>{entry.period}</span><span>{entry.type}</span></div>
      <div className="timeline-copy">
        <h3>{entry.role}</h3>
        <p className="timeline-company">{entry.company}</p>
        {entry.description && <p>{entry.description}</p>}
      </div>
    </motion.li>
  )
}

export default function App() {
  const reduce = useMotionPreference()

  return (
    <MotionConfig reducedMotion={reduce ? 'always' : 'never'}>
      <div id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollProgress />
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero />

          <section className="section about-section" id="about" tabIndex={-1} aria-labelledby="about-title">
            <div className="container">
              <Reveal className="about-intro">
                <SectionTitle eyebrow="About" id="about-title">From networks<br className="desktop-break" /> to delivery.</SectionTitle>
                <p>My work spans two sides of technology. At INTRED, I help keep service-provider networks running and improve how they’re built. At Labverse, I work with designers and developers to take web and mobile projects from requirements to release.</p>
              </Reveal>
              <div className="discipline-grid">
                {disciplines.map((discipline, index) => {
                  const Icon = disciplineIcons[index]
                  return (
                    <Reveal className="discipline" key={discipline.title} delay={index * 0.07} distance={16}>
                      <span className="discipline-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                      <h3>{discipline.title}</h3>
                      <p>{discipline.description}</p>
                      <Tags values={discipline.tags} />
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </section>

          <Work />

          <section className="section experience-section" id="experience" tabIndex={-1} aria-labelledby="experience-title">
            <div className="container divided-layout">
              <Reveal>
                <SectionTitle eyebrow="Experience" id="experience-title">Where I’ve worked.</SectionTitle>
              </Reveal>
              <div className="experience-records">
                <ol className="timeline">
                  {experience.slice(0, 3).map((entry, index) => <TimelineRow entry={entry} index={index} key={entry.company} />)}
                </ol>
                <details className="earlier">
                  <summary>Earlier experience <ChevronDown size={16} aria-hidden="true" /></summary>
                  <ol className="timeline">
                    {experience.slice(3).map((entry, index) => <TimelineRow entry={entry} index={index} key={entry.company} />)}
                  </ol>
                </details>
              </div>
            </div>
          </section>

          <section className="section credentials-section" id="credentials" tabIndex={-1} aria-labelledby="credentials-title">
            <div className="container">
              <Reveal><SectionTitle eyebrow="Credentials" id="credentials-title">Education & certifications</SectionTitle></Reveal>
              <div className="credential-grid">
                <Reveal className="credential-card credential-education">
                  <h3><GraduationCap size={22} aria-hidden="true" /> Education</h3>
                  <ul className="record-list">
                    {education.map(({ title, institution, period }) => (
                      <li key={title}><strong>{title}</strong><span>{institution} · {period}</span></li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal className="credential-card credential-certifications" delay={0.08}>
                  <h3><Asterisk size={22} aria-hidden="true" /> Certifications</h3>
                  <ul className="record-list">
                    {credentials.slice(0, 4).map(({ title, issuer, issued }) => (
                      <li key={title}><strong>{title}</strong><span>{issuer} · {issued}</span></li>
                    ))}
                  </ul>
                  <details className="earlier">
                    <summary>More certifications <ChevronDown size={16} aria-hidden="true" /></summary>
                    <ul className="record-list">
                      {credentials.slice(4).map(({ title, issuer, issued }) => (
                        <li key={title}><strong>{title}</strong><span>{issuer} · {issued}</span></li>
                      ))}
                    </ul>
                  </details>
                </Reveal>
              </div>
            </div>
          </section>

          <section className="contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
            <div className="container">
              <Reveal className="contact-panel">
                <div>
                  <SectionTitle eyebrow="Contact" id="contact-title">Let’s talk.</SectionTitle>
                  <p>Reach out about networks, infrastructure, or technical project delivery.</p>
                  <a className="button button-lavender" href={profile.linkedIn}>Connect on LinkedIn <ArrowUpRight size={18} aria-hidden="true" /></a>
                </div>
                <div className="contact-decoration" aria-hidden="true">
                  <motion.div className="contact-mark" initial={reduce ? false : { rotate: -30, scale: 0.8 }}
                    whileInView={{ rotate: -12, scale: 1 }} viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: reduce ? 0 : 0.64, ease: [0.22, 1, 0.36, 1] }}>
                    <Asterisk size={220} strokeWidth={0.5} />
                  </motion.div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <footer className="container site-footer">
          <span>{profile.name}</span>
          <a className="text-link" href={profile.linkedIn}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
          <a className="text-link" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </footer>
      </div>
    </MotionConfig>
  )
}
