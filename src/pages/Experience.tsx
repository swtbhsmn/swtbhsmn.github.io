import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Check, Download, GraduationCap, Linkedin, Mail, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { currentRole, profileName, yearOfExperience } from '../constant';
import { CtaBanner, Eyebrow, HeroBackdrop, IconBadge, fadeUp, inView, stagger } from '../components/ui/section';

const experiences = [
  {
    title: 'Senior Software Design Engineer',
    company: 'WinWire',
    location: 'Full-time',
    period: 'Oct 2026 — Present',
    summary: 'Currently working as a Senior Software Design Engineer at WinWire.',
    achievements: [],
    technologies: [],
  },
  {
    title: 'Software Engineer',
    company: 'MapleLabs (A Xoriant Company)',
    location: 'Full-time · Hybrid',
    period: 'Aug 2025 — Aug 2026',
    summary: 'Delivered secure full-stack product features and cloud-native services across React, Node.js, TypeScript, Python, and AWS.',
    achievements: [
      'Developed React, TypeScript, and Node.js features backed by REST APIs, JWT authentication, token rotation, and OAuth2 flows.',
      'Built reusable UI components, server-side rendering, routing, and state-management flows to improve usability and initial-load performance.',
      'Delivered backend services with AWS Lambda, API Gateway, and Amazon S3.',
      'Reduced invalid API traffic by 30% with rate limiting and request-validation middleware.',
      'Improved release reliability through peer reviews, automated tests, production troubleshooting, and Agile delivery.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'OAuth2', 'JWT'],
  },
  {
    title: 'Software Engineer',
    company: 'DataGrokr Analytics Pvt. Ltd.',
    location: 'Full-time · Bengaluru, India',
    period: 'Jan 2022 — Jun 2025',
    summary: 'Owned cloud-native application features from implementation and performance tuning through deployment and production support.',
    achievements: [
      'Optimised React components and rendering paths, delivering measured performance improvements of up to 40%.',
      'Reduced load time by 50% through lazy loading and code splitting.',
      'Refactored Context API and Redux state flows, improving interface response time by 40%.',
      'Configured Jenkins on AWS EC2 to automate CI/CD and application deployments.',
      'Implemented OAuth2, JWT, and custom AWS Lambda authorizers for secure, resource-level API access.',
      'Diagnosed production issues from application logs and system behaviour, then delivered root-cause fixes.',
    ],
    technologies: ['React', 'Redux', 'Node.js', 'FastAPI', 'Python', 'AWS', 'Docker', 'Jenkins'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'DataGrokr Analytics Pvt. Ltd.',
    location: 'Internship · Bengaluru, India',
    period: 'Jul 2021 — Dec 2021',
    summary: 'Built APIs for business applications and collaborated with senior engineers on production-ready features.',
    achievements: [
      'Developed Express.js REST APIs that improved data retrieval for reporting dashboards.',
      'Contributed to user-interface development with React and Angular.',
    ],
    technologies: ['Express.js', 'React', 'Angular', 'JavaScript', 'MySQL', 'Git'],
  },
];

const capabilities = [
  { title: 'Frontend', skills: ['React', 'TypeScript', 'Redux', 'Angular', 'Responsive UI', 'Performance'] },
  { title: 'Backend & AI', skills: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'Generative AI'] },
  { title: 'Cloud & Delivery', skills: ['AWS Lambda', 'API Gateway', 'Amazon S3', 'Docker', 'Jenkins', 'CI/CD'] },
  { title: 'Security & Data', skills: ['OAuth2', 'JWT', 'MongoDB', 'MySQL', 'Redis', 'API validation'] },
];

const highlights = [
  { value: yearOfExperience, label: 'years building production software' },
  { value: 'Up to 40%', label: 'measured frontend performance gains' },
  { value: '50%', label: 'reduction in load time' },
  { value: '30%', label: 'fewer invalid API requests' },
];

const Experience = () => (
  <div className="overflow-hidden">
    {/* Header */}
    <section className="relative pb-16 pt-28 lg:pb-20 lg:pt-36">
      <HeroBackdrop />
      <div className="container-wide">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200 sm:text-sm dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20"
            >
              <Sparkles className="h-4 w-4" /> Open to impactful engineering opportunities
            </motion.span>
            <motion.div variants={fadeUp} className="mt-5">
              <Eyebrow>Résumé</Eyebrow>
            </motion.div>
            <motion.h1 variants={fadeUp} className="mt-2 text-4xl font-extrabold leading-[1.08] text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              <span className="gradient-text">{profileName}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-3 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
              {currentRole.title} · {currentRole.company}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              I build reliable web products across the stack—from responsive React interfaces and secure APIs to cloud-native services and practical AI features. My work centres on measurable performance, maintainable systems, and thoughtful user experiences.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-600 dark:text-primary-400" /> Bengaluru, India</span>
              <a href="mailto:contact@swetabh.com" className="inline-flex items-center gap-2 hover:text-primary-600"><Mail className="h-4 w-4 text-primary-600 dark:text-primary-400" /> contact@swetabh.com</a>
              <a href="https://www.linkedin.com/in/swetabhsuman/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary-600"><Linkedin className="h-4 w-4 text-primary-600 dark:text-primary-400" /> LinkedIn profile</a>
            </motion.div>
          </div>
          <motion.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="/docs/Swetabh_Suman_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2">
              <Download className="h-5 w-5" /> Download PDF
            </a>
            <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
              Start a conversation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 gap-y-5 rounded-2xl bg-white/85 p-4 shadow-xl shadow-primary-900/5 ring-1 ring-slate-100 backdrop-blur sm:p-6 lg:grid-cols-4 lg:divide-x lg:divide-slate-200 dark:bg-slate-900/80 dark:ring-slate-800 dark:lg:divide-slate-700/60"
        >
          {highlights.map((h) => (
            <div key={h.label} className="px-3 sm:px-5">
              <p className="font-display text-2xl font-bold sm:text-3xl"><span className="gradient-text">{h.value}</span></p>
              <p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">{h.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>

    <section className="section-padding pb-20">
      <div className="container-max grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        {/* Timeline */}
        <div aria-labelledby="experience-heading">
          <motion.div {...inView} variants={fadeUp} className="mb-10 flex items-center gap-4">
            <IconBadge icon={Briefcase} />
            <div>
              <Eyebrow>Career</Eyebrow>
              <h2 id="experience-heading" className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">Professional experience</h2>
            </div>
          </motion.div>

          <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[0.7rem] before:top-4 before:w-0.5 before:bg-primary-200 dark:before:bg-primary-500/30">
            {experiences.map((exp, index) => (
              <motion.article key={`${exp.company}-${exp.period}`} {...inView} variants={fadeUp} className="relative pl-10">
                <span
                  className={`absolute left-0 top-7 h-6 w-6 rounded-full border-[6px] border-white bg-primary-600 shadow dark:border-slate-950 dark:bg-primary-400 ${
                    index === 0 ? 'ring-4 ring-primary-200 dark:ring-primary-500/30' : ''
                  }`}
                />
                <div className="card p-6 hover:translate-y-0 sm:p-8">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{exp.title}</h3>
                      <p className="mt-0.5 font-semibold text-primary-700 dark:text-primary-300">{exp.company}</p>
                    </div>
                    <div className="shrink-0 text-sm sm:text-right">
                      <span className="inline-block rounded-full bg-primary-50 px-3 py-1 font-semibold text-primary-700 dark:bg-primary-500/10 dark:text-primary-300">{exp.period}</span>
                      <p className="mt-1.5 text-slate-500 dark:text-slate-400">{exp.location}</p>
                    </div>
                  </div>
                  <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">{exp.summary}</p>
                  {exp.achievements.length > 0 && (
                    <ul className="mt-5 space-y-3">
                      {exp.achievements.map((a) => (
                        <li key={a} className="flex items-start gap-3 text-sm leading-6 text-slate-600 sm:text-base dark:text-slate-400">
                          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-500/15">
                            <Check className="h-3 w-3 text-primary-700 dark:text-primary-300" aria-hidden="true" />
                          </span>
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {exp.technologies.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.technologies.map((t) => (
                        <span key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <motion.section {...inView} variants={fadeUp} aria-labelledby="skills-heading" className="card p-6 hover:translate-y-0">
            <Eyebrow>Toolbox</Eyebrow>
            <h2 id="skills-heading" className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Core capabilities</h2>
            <div className="mt-5 space-y-4">
              {capabilities.map((c) => (
                <div key={c.title}>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">{c.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {c.skills.map((s) => (
                      <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...inView} variants={fadeUp} aria-labelledby="education-heading" className="rounded-2xl bg-gradient-to-br from-primary-50 to-indigo-50 p-6 ring-1 ring-primary-100 dark:from-primary-500/10 dark:to-indigo-500/5 dark:ring-primary-500/20">
            <GraduationCap className="h-7 w-7 text-primary-700 dark:text-primary-300" />
            <h2 id="education-heading" className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Education</h2>
            <p className="mt-3 font-semibold text-slate-800 dark:text-slate-100">B.Tech, Computer Science</p>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">Lovely Professional University · 2021</p>
          </motion.section>

          <motion.section {...inView} variants={fadeUp} aria-labelledby="focus-heading" className="card p-6 hover:translate-y-0">
            <Eyebrow>Beyond work</Eyebrow>
            <h2 id="focus-heading" className="mt-1 text-xl font-bold text-slate-900 dark:text-white">Product mindset</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">I build independent products and open-source utilities, including AI-assisted experiences and a published TypeScript string utility package.</p>
            <Link to="/projects" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:gap-3 dark:text-primary-400">
              View selected work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.section>
        </aside>
      </div>
    </section>

    <section className="section-padding pb-24">
      <div className="container-max">
        <CtaBanner />
      </div>
    </section>
  </div>
);

export default Experience;
