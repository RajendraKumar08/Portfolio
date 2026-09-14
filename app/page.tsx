import { projects } from './data/projects'

const education = [
  {
    school: 'Motilal Nehru National Institute of Technology Allahabad',
    degree: 'B.Tech. (Civil Engineering)',
    period: '2024 – 2028',
    detail: 'CPI: 8.1 (till 8th sem)',
  },
  {
    school: 'PPS, Kotda, Jalore',
    degree: 'RBSE (Class 12th)',
    period: '2022',
    detail: '89.40%',
  },
  {
    school: 'Govt. Senior Secondary School, Bhopat, Jalore',
    degree: 'RBSE (Class 10th)',
    period: '2020',
    detail: '87%',
  },
]

const skills = [
  'C++',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'Prisma',
  'Tailwind CSS',
  'GitHub',
  'VS Code',
  'Postman',
  'Socket.IO',
  'Razorpay',
  'Shiprocket',
]

const achievements = [
  '1st Place, Coding (Coding Event) Avishkar, MNNIT',
  'CodeChef 2-Star with a rating of 1422',
  '1st Place, Calculitra B-Roll Competition, Chitsrangan, MNNIT',
]

const responsibilities = [
  {
    title: 'Student Mentor, Student Mentorship Program (SMP)',
    period: '2025 – Present',
    description: 'Guided students and mentored candidates for SMP recruitment.',
  },
  {
    title: 'Videographer, Media House of MNNIT (MHM)',
    period: '2024 – Present',
    description: 'Recorded interviews and campus events and handled camera operations.',
  },
]

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#0b0b0f] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="float-orb absolute left-[-80px] top-10 h-72 w-72 rounded-full bg-pink-500/20 blur-[110px]" />
        <div className="float-orb absolute bottom-0 right-[-30px] h-96 w-96 rounded-full bg-violet-500/20 blur-[130px] [animation-delay:1s]" />
        <div className="glow-pulse absolute left-1/2 top-20 h-48 w-48 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 blur-2xl" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0f]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="fade-up">
            <p className="text-xs uppercase tracking-[0.35em] text-pink-300">Portfolio</p>
            <h1 className="text-2xl font-bold tracking-tight">Rajendra Kumar</h1>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
            <a href="#about" className="transition hover:text-pink-300">About</a>
            <a href="#education" className="transition hover:text-pink-300">Education</a>
            <a href="#projects" className="transition hover:text-pink-300">Projects</a>
            <a href="#contact" className="transition hover:text-pink-300">Contact</a>
          </nav>
        </div>
      </header>

      <section className="hero-grid relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-[1.35fr_0.9fr]">
          <div className="fade-up">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-pink-200 shadow-[0_0_24px_rgba(244,114,182,0.2)]">
              Full-Stack Developer
            </div>

            <h2 className="max-w-xl text-4xl font-black leading-[1.08] tracking-[-0.04em] md:text-6xl">
              I build digital products that feel <span className="gradient-text">premium</span>, fast, and real.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
              I’m Rajendra Kumar, a B.Tech graduate from MNNIT Allahabad, crafting modern web experiences with strong product thinking, backend depth, and a sharp eye for user experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-3 font-semibold text-white shadow-[0_18px_40px_rgba(192,132,252,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(244,114,182,0.35)]"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition duration-300 hover:border-pink-400 hover:text-pink-200"
              >
                Let’s Talk
              </a>
            </div>
          </div>

          <div className="glass-card shimmer relative rounded-[2rem] p-6 shadow-[0_25px_60px_rgba(30,27,75,0.45)]">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-zinc-400">Profile</p>
                <h3 className="mt-2 text-2xl font-bold text-white">Rajendra Kumar</h3>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-pink-500 to-violet-500 text-xl font-black text-white shadow-lg shadow-pink-500/30">
                RK
              </div>
            </div>

            <div className="space-y-4 text-sm text-zinc-300">
              <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/3 p-3">
                <span className="mt-1 text-pink-400">●</span>
                <div>
                  <p className="font-medium text-white">Roll No.</p>
                  <p>2041080</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/3 p-3">
                <span className="mt-1 text-pink-400">●</span>
                <div>
                  <p className="font-medium text-white">Degree</p>
                  <p>B.Tech. Civil Engineering</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-white/5 bg-white/3 p-3">
                <span className="mt-1 text-pink-400">●</span>
                <div>
                  <p className="font-medium text-white">Institute</p>
                  <p>MNNIT Allahabad, Prayagraj</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 className="text-3xl font-bold md:text-4xl">About</h3>
          <div className="h-px flex-1 bg-linear-to-r from-pink-500 via-violet-500 to-transparent" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass-card rounded-[1.7rem] p-6">
            <p className="text-base leading-relaxed text-zinc-300">
              I enjoy turning ideas into thoughtfully designed digital products that balance performance, usability, and real-world impact. My work sits at the intersection of frontend polish, backend logic, and scalable product thinking.
            </p>
          </div>
          <div className="glass-card rounded-[1.7rem] p-6">
            <p className="text-base leading-relaxed text-zinc-300">
              I’m especially drawn to e-commerce systems, AI-driven experiences, and highly usable platforms where user trust, smooth interaction, and smart engineering all matter equally.
            </p>
          </div>
        </div>
      </section>

      <section id="education" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 className="text-3xl font-bold md:text-4xl">Education</h3>
          <div className="h-px flex-1 bg-linear-to-r from-pink-500 via-violet-500 to-transparent" />
        </div>

        <div className="space-y-5">
          {education.map((item) => (
            <div key={item.school} className="glass-card flex flex-col gap-3 rounded-[1.5rem] p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xl font-semibold text-white">{item.school}</p>
                <p className="mt-1 text-zinc-300">{item.degree}</p>
              </div>
              <div className="text-left md:text-right">
                <p className="text-zinc-400">{item.period}</p>
                <p className="font-medium text-pink-300">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 className="text-3xl font-bold md:text-4xl">Selected Projects</h3>
          <div className="h-px flex-1 bg-linear-to-r from-pink-500 via-violet-500 to-transparent" />
        </div>

        <div className="space-y-8">
          {projects.map((project) => (
            <article key={project.title} className="glass-card group rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:border-pink-400/40 md:p-7">
              <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <h4 className="text-2xl font-bold text-white">{project.title}</h4>
                </div>
                <span className="rounded-full border border-pink-500/20 bg-pink-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-pink-200">
                  {project.period}
                </span>
              </div>

              <p className="max-w-3xl text-zinc-300 leading-relaxed">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-pink-200">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.title === 'Fabric Commerce Platform' && (
                  <>
                    <a href="https://github.com/RajendraKumar08/Payal-Fabrics" target="_blank" rel="noreferrer" className="rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-2 text-sm font-medium text-pink-200 transition hover:border-pink-400 hover:text-white">
                      GitHub Repo
                    </a>
                    <a href="https://www.payalfabricstore.com/" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-violet-400 hover:text-violet-200">
                      Live Demo
                    </a>
                  </>
                )}
                {project.title === 'Re-check – AI Powered Interview Platform' && (
                  <>
                    <a href="https://github.com/RajendraKumar08/Re_check" target="_blank" rel="noreferrer" className="rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-2 text-sm font-medium text-pink-200 transition hover:border-pink-400 hover:text-white">
                      GitHub Repo
                    </a>
                    <a href="https://re-check-gamma.vercel.app/" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-violet-400 hover:text-violet-200">
                      Live Demo
                    </a>
                  </>
                )}
              </div>

              <ul className="mt-6 space-y-3 text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 text-pink-400">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 className="text-3xl font-bold md:text-4xl">Technical Skills & Interests</h3>
          <div className="h-px flex-1 bg-linear-to-r from-pink-500 via-violet-500 to-transparent" />
        </div>

        <div className="glass-card rounded-[2rem] p-6">
          <p className="mb-5 text-zinc-300">
            <span className="font-semibold text-white">Languages:</span> C++, JavaScript, TypeScript
          </p>
          <p className="mb-5 text-zinc-300">
            <span className="font-semibold text-white">Developer Tools:</span> Git, GitHub, VS Code, Postman, Chrome DevTools
          </p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1.5 text-sm text-zinc-200 transition hover:border-pink-400/50 hover:text-pink-200">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 className="text-3xl font-bold md:text-4xl">Positions of Responsibility</h3>
          <div className="h-px flex-1 bg-linear-to-r from-pink-500 via-violet-500 to-transparent" />
        </div>

        <div className="space-y-5">
          {responsibilities.map((role) => (
            <div key={role.title} className="glass-card flex flex-col gap-3 rounded-[1.5rem] p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{role.title}</p>
                <p className="mt-1 text-zinc-300">{role.description}</p>
              </div>
              <span className="text-sm text-pink-300 md:pl-4">{role.period}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 className="text-3xl font-bold md:text-4xl">Achievements</h3>
          <div className="h-px flex-1 bg-linear-to-r from-pink-500 via-violet-500 to-transparent" />
        </div>

        <div className="glass-card rounded-[2rem] p-6">
          <ul className="space-y-3 text-zinc-300">
            {achievements.map((achievement) => (
              <li key={achievement} className="flex gap-3">
                <span className="mt-1 text-pink-400">•</span>
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h3 className="text-3xl font-bold md:text-4xl">Coding Profile</h3>
          <div className="h-px flex-1 bg-linear-to-r from-pink-500 via-violet-500 to-transparent" />
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="glass-card rounded-[1.5rem] p-5">
            <p className="text-zinc-400">LeetCode - Max Rating</p>
            <p className="mt-2 text-2xl font-bold text-white">1620</p>
          </div>
          <div className="glass-card rounded-[1.5rem] p-5">
            <p className="text-zinc-400">Codeforces - Max Rating</p>
            <p className="mt-2 text-2xl font-bold text-white">961</p>
          </div>
          <div className="glass-card rounded-[1.5rem] p-5">
            <p className="text-zinc-400">CodeChef - Max Rating</p>
            <p className="mt-2 text-2xl font-bold text-white">1422</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <div className="glass-card rounded-[2rem] border border-pink-500/20 bg-linear-to-r from-pink-500/10 via-violet-500/10 to-transparent p-8 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-pink-300">Contact</p>
              <h3 className="mt-3 text-3xl font-bold md:text-4xl">Let’s build something meaningful.</h3>
            </div>

            <div className="flex flex-col gap-3 text-sm text-zinc-200 md:text-right">
              <a href="tel:+918233880779" className="transition hover:text-pink-300">+91-8233880779</a>
              <a href="mailto:rkdprjrt343040@gmail.com" className="transition hover:text-pink-300">rkdprjrt343040@gmail.com</a>
              <a href="mailto:rajnedra.20241080@mmnit.ac.in" className="transition hover:text-pink-300">rajnedra.20241080@mmnit.ac.in</a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <a href="https://github.com/RajendraKumar08" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-zinc-900 px-4 py-2 transition hover:border-pink-400 hover:text-pink-300">
              GitHub Profile
            </a>
            <a href="https://www.linkedin.com/in/rajendra-kumar-250081275/" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-zinc-900 px-4 py-2 transition hover:border-pink-400 hover:text-pink-300">
              LinkedIn Profile
            </a>
            <a href="https://www.payalfabricstore.com/" target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-zinc-900 px-4 py-2 transition hover:border-pink-400 hover:text-pink-300">
              Payal Fabrics
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}