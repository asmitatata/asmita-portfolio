import { useState, useEffect } from 'react'
import asmitaPhoto from './assets/asmita.jpg'
import logoHimalayaItClub from './assets/himalaya_itclub.jpg'
import logoAiesec from './assets/aiesec.jpg'
import logoCodeYatra from './assets/codeyatra.jpg'
import logoCodeForChange from './assets/codeforchange.jpg'
import logoCsit from './assets/csit_association_of_nepal.jpg'

const sections = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'certificates',
  'achievements',
  'contact',
]

const heroRoles = [
  'Web Developer',
  'CSIT Student',
  'Tech Enthusiast',
]

function App() {
  const [active, setActive] = useState('home')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length)
    }, 2200)

    return () => clearInterval(id)
  }, [])

  const handleNavClick = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActive(id)
      setIsMobileNavOpen(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setFeedback('')

    try {
      const res = await fetch(import.meta.env.VITE_API_URL || 'http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send message')
      setFeedback('Message sent successfully. Thank you!')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      setFeedback(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="min-h-screen text-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="text-sm font-medium leading-tight">
              <div className="text-slate-100">Asmita Sharma</div>
              <div className="text-xs text-slate-400">Web Developer · MERN Stack</div>
            </div>
          </div>
          <nav className="hidden gap-4 text-xs font-medium text-slate-300 sm:flex">
            {sections.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                className={`rounded-full px-3 py-1 capitalize transition ${
                  active === id ? 'bg-primary text-slate-50' : 'hover:bg-slate-800/80'
                }`}
              >
                {id === 'achievements' ? 'Achievements' : id}
              </button>
            ))}
          </nav>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 hover:border-accent hover:text-accent sm:hidden"
            onClick={() => setIsMobileNavOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            <span className="mr-1 text-[0.7rem]">Menu</span>
            <span className="flex flex-col gap-[3px]">
              <span className={`h-[2px] w-3 rounded-full bg-current transition ${isMobileNavOpen ? 'translate-y-[3px] rotate-45' : ''}`} />
              <span className={`h-[2px] w-3 rounded-full bg-current transition ${isMobileNavOpen ? 'opacity-0' : ''}`} />
              <span className={`h-[2px] w-3 rounded-full bg-current transition ${isMobileNavOpen ? '-translate-y-[3px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
        {isMobileNavOpen && (
          <div className="border-t border-slate-800 bg-slate-950/95 sm:hidden">
            <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 py-3 text-[0.7rem] font-medium text-slate-200">
              {sections.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  className={`rounded-full px-3 py-1 capitalize transition ${
                    active === id ? 'bg-primary text-slate-50' : 'bg-slate-900/80 hover:bg-slate-800'
                  }`}
                >
                  {id === 'achievements' ? 'Achievements' : id}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-16 pt-10">
        <section
          id="home"
          className="grid gap-10 rounded-3xl bg-gradient-to-br from-primary-dark/80 via-slate-950 to-slate-900 p-8 shadow-xl shadow-primary/20 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
        >
          <div className="flex flex-col justify-center gap-2">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Hi, I am</p>
            <h1 className="text-4xl font-extrabold leading-tight text-slate-50 sm:text-5xl">
              Asmita Sharma
            </h1>
            <p className="text-base font-bold text-accent">
              {heroRoles[roleIndex]}
            </p>
            <p className="max-w-xl text-sm text-slate-300">
              A MERN stack web developer focused on building clean, scalable and user-friendly applications. I enjoy
              turning ideas into real products, collaborating with teams, and continuously learning modern web
              technologies.
            </p>
            <div className="flex flex-wrap gap-3 text-xs">
              <button
                type="button"
                onClick={() => handleNavClick('projects')}
                className="rounded-full bg-accent px-5 py-2 font-semibold text-slate-900 shadow-md shadow-amber-500/40 hover:bg-yellow-300"
              >
                View Projects
              </button>
              <a
                href="/Asmita_Sharma_CV.pdf"
                download
                className="rounded-full border border-slate-500 px-5 py-2 font-semibold text-slate-100 hover:border-accent hover:text-accent"
              >
                Download CV
              </a>
              <a
                href="https://www.linkedin.com/in/asmita-sharma11/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-500 px-5 py-2 font-medium text-slate-100 hover:border-accent hover:text-accent"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/asmitatata"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-500 px-5 py-2 font-medium text-slate-100 hover:border-accent hover:text-accent"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative h-52 w-52 overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-primary/60 via-slate-900 to-slate-950 shadow-lg shadow-primary/40">
              <img
                src={asmitaPhoto}
                alt="Asmita Sharma"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent px-4 pb-4 pt-8 text-center text-[0.7rem] text-slate-200">
                <p className="font-semibold text-accent">Kathmandu, Nepal</p>
                <p className="mt-1 text-[0.68rem] text-slate-300">Web developer · MERN stack</p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mt-14 grid gap-8 rounded-3xl border border-slate-800 bg-slate-950/60 p-8 sm:grid-cols-[2fr_1.2fr]">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">About</h2>
            <p className="mt-3 text-lg font-semibold text-slate-50">A web developer who loves clean & thoughtful design.</p>
            <p className="mt-4 text-sm text-slate-300">
              I&apos;m a web developer with a strong foundation in the MERN stack. I enjoy building products that feel
              simple to use, yet are robust under the hood. My experiences in college projects, trainings, and
              communities have helped me grow leadership, communication, and teamwork skills.
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Outside of work and study, I enjoy music, books, and hiking. These interests keep me creative and help me
              bring fresh perspectives to the products I build.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-xs text-slate-200">
            <h3 className="text-sm font-semibold text-slate-100">Quick Info</h3>
            <dl className="mt-4 space-y-2">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Location</dt>
                <dd className="text-right text-slate-100">Purano-Baneshwor, Kathmandu</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Email</dt>
                <dd className="text-right text-slate-100">asmita2597@gmail.com</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">Phone</dt>
                <dd className="text-right text-slate-100">
                  <a
                    href="tel:+9779840035161"
                    className="underline-offset-2 hover:underline"
                    aria-label="Call Asmita on +977 9840035161"
                  >
                    +977 9+++++++++
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section id="skills" className="mt-14 rounded-3xl border border-slate-800 bg-slate-950/60 p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Skills</h2>
          <p className="mt-3 text-lg font-semibold text-slate-50">Technologies I work with</p>
          <div className="mt-6 grid gap-5 text-xs text-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-sm font-semibold text-slate-100">Programming Languages</h3>
              <p className="mt-2 text-slate-300">JavaScript · TypeScript · C · C++</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-sm font-semibold text-slate-100">Frontend</h3>
              <p className="mt-2 text-slate-300">React · Next.js · HTML · CSS · Tailwind · Bootstrap</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-sm font-semibold text-slate-100">Backend</h3>
              <p className="mt-2 text-slate-300">Node.js · Express · REST APIs</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-sm font-semibold text-slate-100">Databases</h3>
              <p className="mt-2 text-slate-300">Firebase · MongoDB · MySQL</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-sm font-semibold text-slate-100">Tools</h3>
              <p className="mt-2 text-slate-300">Git · GitHub · VS Code · Figma</p>
            </div>
          </div>
        </section>

        <section id="projects" className="mt-14 rounded-3xl border border-slate-800 bg-slate-950/60 p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Projects</h2>
          <p className="mt-3 text-lg font-semibold text-slate-50">Selected work</p>
          <div className="mt-6 grid gap-6 text-xs text-slate-200 md:grid-cols-2">
            <article className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-sm font-semibold text-slate-100">Forest Employee Training Management System</h3>
              <p className="mt-2 text-slate-300">
                Web application built with Next.js, Node.js and Firebase to manage forest employees, keep records and
                track assignments.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300">
                <li>Manages employee details, roles and assignment history.</li>
                <li>Schedules trainings and lets employees view upcoming sessions.</li>
                <li>Provides an organized dashboard for administrators.</li>
              </ul>
              <p className="mt-3 text-[0.7rem] text-slate-400">Next.js · Node.js · Firebase</p>
            </article>

            <article className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-sm font-semibold text-slate-100">Local Service Provider Management System</h3>
              <p className="mt-2 text-slate-300">
                Final year project platform for customers to request local services and for providers to accept and
                complete jobs.
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-300">
                <li>AI-based k-cluster logic for recommending suitable service providers.</li>
                <li>Haversine distance calculation for location-aware suggestions.</li>
                <li>Workflow from job request to completion and feedback.</li>
              </ul>
              <p className="mt-3 text-[0.7rem] text-slate-400">Next.js · Node.js · Firebase · TypeScript</p>
            </article>

            <article className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/60 p-5 md:col-span-2">
              <h3 className="text-sm font-semibold text-slate-100">Weather Website</h3>
              <p className="mt-2 text-slate-300">
                A simple and responsive weather web app that consumes a public weather API and displays current
                conditions for searched locations.
              </p>
              <p className="mt-3 text-[0.7rem] text-slate-400">HTML · CSS · JavaScript · Public Weather API</p>
            </article>
          </div>
        </section>

        <section id="education" className="mt-14 grid gap-8 rounded-3xl border border-slate-800 bg-slate-950/60 p-8 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Education</h2>
            <p className="mt-3 text-lg font-semibold text-slate-50">Academic background</p>
            <div className="mt-6 space-y-5 text-xs text-slate-200">
              <div className="border-l border-slate-700 pl-4">
                <p className="text-[0.7rem] uppercase tracking-wide text-slate-400">2022 – Present</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">Himalaya College of Engineering</p>
                <p className="text-[0.8rem] text-slate-300">B.Sc. CSIT · Tribhuvan University</p>
              </div>
              <div className="border-l border-slate-700 pl-4">
                <p className="text-[0.7rem] uppercase tracking-wide text-slate-400">2018 – 2020</p>
                <p className="mt-1 text-sm font-semibold text-slate-100">Trinity International SS &amp; College</p>
                <p className="text-[0.8rem] text-slate-300">High School · Science</p>
              </div>
            </div>
          </div>

          <div id="certificates" className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-xs text-slate-200">
            <h3 className="text-sm font-semibold text-slate-100">Certificates &amp; Training</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <p className="font-medium text-slate-100">Web Development Training</p>
                <p className="text-[0.8rem] text-slate-300">Himalaya College of Engineering · Nov 2022 – Feb 2023</p>
              </li>
              <li>
                <p className="font-medium text-slate-100">MERN Stack Training</p>
                <p className="text-[0.8rem] text-slate-300">Sipalaya Info Tech Pvt. Ltd. · 2024</p>
              </li>
              <li>
                <p className="font-medium text-slate-100">Master of Ceremony · HEX 2023</p>
                <p className="text-[0.8rem] text-slate-300">Hosted and coordinated sessions for HEX 2023.</p>
              </li>
              <li>
                <p className="font-medium text-slate-100">HEX Genius Hackathon Organizer</p>
                <p className="text-[0.8rem] text-slate-300">Organizer for HEX Genius Hackathon · July 2023</p>
              </li>
              <li>
                <p className="font-medium text-slate-100">Git &amp; GitHub Version Control Certification</p>
                <p className="text-[0.8rem] text-slate-300">July 2024</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="achievements" className="mt-14 rounded-3xl border border-slate-800 bg-slate-950/60 p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Achievements &amp; Community</h2>
          <p className="mt-3 text-lg font-semibold text-slate-50">Growing through community &amp; leadership</p>
          <p className="mt-4 text-sm text-slate-300">
            I actively participate in tech communities and student organizations, taking on leadership roles in events,
            finance, and documentation. These experiences have strengthened my teamwork, problem-solving, and
            communication skills.
          </p>
          <ul className="mt-5 grid gap-4 text-xs text-slate-200 sm:grid-cols-2">
            <li className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center gap-3">
                <img
                  src={logoHimalayaItClub}
                  alt="Himalaya IT Club logo"
                  className="h-7 w-7 rounded-full border border-slate-700 object-cover"
                />
                <p className="font-semibold text-slate-100">Himalaya IT Club</p>
              </div>
              <p className="mt-2 text-slate-300">
                President (current), previously Vice Secretary and Executive Committee Member. Led club activities and
                events for IT students, focusing on coordination, documentation, and community building.
              </p>
            </li>
            <li className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center gap-3">
                <img
                  src={logoAiesec}
                  alt="AIESEC in Nepal logo"
                  className="h-7 w-7 rounded-full border border-slate-700 object-cover bg-slate-50"
                />
                <p className="font-semibold text-slate-100">AIESEC in Nepal</p>
              </div>
              <p className="mt-2 text-slate-300">
                Took on roles such as Vice President Finance, Education Manager, and Junior Marketing Manager,
                developing skills in budgeting, event planning, marketing, and cross-functional team leadership.
              </p>
            </li>
            <li className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center gap-3">
                <img
                  src={logoCodeYatra}
                  alt="CodeYatra logo"
                  className="h-7 w-7 rounded-full border border-slate-700 object-cover bg-slate-50"
                />
                <p className="font-semibold text-slate-100">CodeYatra · 48-hour Hackathon</p>
              </div>
              <p className="mt-2 text-slate-300">
                Core committee member for a 48-hour hackathon, working as Finance &amp; Documentation Head to manage
                budgets, coordinate with teams, and ensure all technical and event details were clearly documented.
              </p>
            </li>
            <li className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center gap-3">
                <img
                  src={logoCsit}
                  alt="CSIT Association of Nepal logo"
                  className="h-7 w-7 rounded-full border border-slate-700 object-cover bg-slate-50"
                />
                <p className="font-semibold text-slate-100">CSIT Association of Nepal</p>
              </div>
              <p className="mt-2 text-slate-300">
                College Representative, helping coordinate between students and the association and supporting
                college-level events and programs.
              </p>
            </li>
            <li className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="flex items-center gap-3">
                <img
                  src={logoCodeForChange}
                  alt="Code for Change logo"
                  className="h-7 w-7 rounded-full border border-slate-700 object-cover bg-slate-50"
                />
                <p className="font-semibold text-slate-100">Code for Change</p>
              </div>
              <p className="mt-2 text-slate-300">
                Member contributing to tech-focused community projects, events, and workshops that promote learning and
                the use of technology for positive change.
              </p>
            </li>
          </ul>
        </section>

        <section id="contact" className="mt-14 rounded-3xl border border-slate-800 bg-slate-950/60 p-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">Contact</h2>
          <p className="mt-3 text-lg font-semibold text-slate-50">Let&apos;s work together</p>
          <div className="mt-6 grid gap-8 text-xs text-slate-200 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)]">
            <div className="space-y-3">
              <p className="text-slate-300">
                I&apos;m open to internships, junior developer roles, and collaborations on interesting web projects.
              </p>
              <div>
                <p className="text-[0.8rem] text-slate-400">Email</p>
                <a href="mailto:asmita2597@gmail.com" className="text-[0.8rem] text-slate-100">
                  asmita2597@gmail.com
                </a>
              </div>
              <div>
                <p className="text-[0.8rem] text-slate-400">Phone</p>
                <a
                  href="tel:+9779840035161"
                  className="text-[0.8rem] text-slate-100 underline-offset-2 hover:underline"
                  aria-label="Call Asmita on +977 9840035161"
                >
                  +977 9+++++++++
                </a>
              </div>
              <div>
                <p className="text-[0.8rem] text-slate-400">Location</p>
                <p className="text-[0.8rem] text-slate-100">Purano-Baneshwor, Kathmandu</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-[0.75rem] font-medium text-slate-200">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-100 outline-none ring-0 transition focus:border-accent"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-[0.75rem] font-medium text-slate-200">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-100 outline-none ring-0 transition focus:border-accent"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-[0.75rem] font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  value={form.message}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs text-slate-100 outline-none ring-0 transition focus:border-accent"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-2 text-xs font-semibold text-slate-900 shadow-md shadow-amber-500/40 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {feedback && (
                <p className="text-[0.75rem] text-slate-300">
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900/80 bg-slate-950/80 py-5 text-center text-[0.7rem] text-slate-500">
        © {new Date().getFullYear()} Asmita Sharma. All rights reserved.
      </footer>
    </div>
  )
}

export default App
