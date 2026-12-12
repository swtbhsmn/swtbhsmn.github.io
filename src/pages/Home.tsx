import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Cloud,
  Download,
  Globe,
  Plus,
  Rocket,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  certification,
  currentRole,
  heroStats,
  heroTagline,
  heroTech,
  profileName,
  techStack,
  timeline,
} from '../constant';
import { ProjectStatus } from '../components/projects/ProjectStatus';
import { StatusBoard } from '../components/projects/StatusBoard';
import { useGetProjectsQuery } from '../store/projectsApi';
import { Eyebrow as SectionEyebrow, TechIcon, fadeUp, inView, stagger } from '../components/ui/section';

const statIcons = { rocket: Rocket, cloud: Cloud, globe: Globe };

const Home = () => {
  const { data: projects, isLoading: projectsLoading } = useGetProjectsQuery();
  const featured = (projects ?? []).filter((p) => p.featured).slice(0, 3);
  const journey = timeline.slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative pt-20 lg:pt-28">
        {/* backdrop */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-primary-50 via-white to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-950" />
          <div className="absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full bg-primary-300/40 blur-3xl dark:bg-primary-700/25" />
          <div className="absolute left-[-15%] top-40 h-[420px] w-[420px] rounded-full bg-sky-200/50 blur-3xl dark:bg-indigo-800/20" />
          <svg
            className="absolute bottom-0 left-0 w-full text-white dark:text-slate-950"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path fill="currentColor" d="M0,64 C360,140 720,0 1080,48 C1260,72 1380,96 1440,88 L1440,120 L0,120 Z" />
          </svg>
        </div>

        <div className="container-wide">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
            {/* copy */}
            <motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10 pt-6 lg:pt-0">
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200 sm:text-sm dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {currentRole.title}
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="mt-5 text-[2.6rem] font-extrabold leading-[1.05] text-slate-900 sm:text-6xl lg:text-7xl dark:text-white"
              >
                Hi, I’m
                <span className="relative mt-1 block w-fit">
                  <span className="gradient-text">{profileName}</span>
                  <svg
                    aria-hidden
                    className="absolute -bottom-3 left-[30%] h-3 w-[70%] text-indigo-400/70"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                  >
                    <path d="M2 9 C60 2 140 2 198 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
              >
                {heroTagline}
              </motion.p>

              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3">
                {heroTech.map((t) => (
                  <TechIcon key={t.name} tech={t} size="sm" />
                ))}
                <a
                  href={certification.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 hidden items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md sm:inline-flex dark:bg-slate-900/80 dark:text-slate-100 dark:ring-slate-700"
                >
                  <BadgeCheck className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  {certification.title}
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/projects" className="btn-primary inline-flex items-center justify-center">
                  Explore My Work
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <a
                  href="/docs/Swetabh_Suman_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary hidden items-center justify-center sm:inline-flex"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download Resume
                </a>
                <a
                  href="/docs/Swetabh_Suman_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-500 sm:hidden dark:text-slate-400"
                >
                  <Download className="h-4 w-4" /> Download resume
                </a>
              </motion.div>
            </motion.div>

            {/* portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none"
            >
              <div className="relative mx-auto aspect-square w-[85%] sm:w-[75%] lg:w-[88%]">
                <div className="absolute inset-[6%] rounded-full bg-gradient-to-br from-primary-400 via-primary-600 to-indigo-700 opacity-90 blur-[2px] dark:opacity-70" />
                <div className="absolute inset-[6%] rotate-12 rounded-full border-2 border-dashed border-primary-300/60 dark:border-primary-400/30" />
                <img
                  src="/images/SwetabhSuman.png"
                  alt={profileName}
                  className="relative h-full w-full rounded-full object-cover [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
                />
              </div>
            </motion.div>
          </div>

          {/* stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="relative z-10 -mt-6 grid grid-cols-3 divide-x divide-slate-200/80 rounded-2xl bg-white/85 p-2 shadow-xl shadow-primary-900/10 ring-1 ring-white backdrop-blur-xl sm:p-4 lg:-mt-24 lg:ml-auto lg:w-[46%] dark:divide-slate-700/60 dark:bg-slate-900/80 dark:shadow-black/40 dark:ring-slate-800"
          >
            {heroStats.map((s) => {
              const Icon = statIcons[s.icon];
              return (
                <div key={s.label} className="flex flex-col items-center gap-1 px-1 py-2 text-center sm:flex-row sm:gap-3 sm:px-3 sm:text-left">
                  <Icon className="h-5 w-5 shrink-0 text-primary-600 sm:h-6 sm:w-6 dark:text-primary-400" />
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-bold text-slate-900 sm:text-xl dark:text-white">
                      {s.value}
                    </div>
                    <div className="text-[10px] leading-tight text-slate-500 sm:text-xs dark:text-slate-400">{s.label}</div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ───────────────────── Technologies ───────────────────── */}
      <section className="section-padding pb-8 pt-16 lg:pt-20">
        <div className="container-max">
          <motion.div {...inView} variants={stagger}>
            <motion.div variants={fadeUp} className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionEyebrow>My Expertise</SectionEyebrow>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                  Technologies I Work With
                </h2>
              </div>
              <Link
                to="/skills"
                className="group inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-300"
              >
                Always learning, always building.
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-100 text-primary-600 transition group-hover:translate-x-1 dark:bg-primary-500/15 dark:text-primary-300">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              {techStack.slice(0, 10).map((t) => (
                <TechIcon key={t.name} tech={t} />
              ))}
              <Link
                to="/skills"
                className="icon-tile h-14 gap-1 px-5 text-sm font-semibold text-slate-700 sm:h-16 dark:text-slate-200"
              >
                <Plus className="h-4 w-4" /> More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── Featured Projects ─────────────────── */}
      <section className="section-padding py-16 lg:py-20">
        <div className="container-max grid gap-8 lg:grid-cols-[280px_1fr] lg:items-center lg:gap-12">
          <motion.div {...inView} variants={fadeUp} className="flex items-end justify-between lg:block">
            <div>
              <span className="hidden lg:inline-flex">
                <SectionEyebrow>Portfolio</SectionEyebrow>
              </span>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl lg:mt-2 lg:text-4xl dark:text-white">
                Featured Projects
              </h2>
              <p className="mt-3 hidden text-slate-600 lg:block dark:text-slate-400">
                Real-world products, built and shipped end-to-end.
              </p>
            </div>
            <Link to="/projects" className="btn-primary mt-8 hidden items-center lg:inline-flex">
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 lg:hidden dark:text-primary-400"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <div className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {projectsLoading &&
              [0, 1, 2].map((i) => (
                <div key={i} aria-hidden className="card w-[78%] shrink-0 animate-pulse overflow-hidden hover:translate-y-0 sm:w-auto">
                  <div className="aspect-[16/10] bg-slate-200 dark:bg-slate-800" />
                  <div className="space-y-3 p-5">
                    <div className="h-5 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
                    <div className="h-3 w-4/5 rounded bg-slate-200 dark:bg-slate-800" />
                  </div>
                </div>
              ))}
            {featured.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="w-[78%] shrink-0 snap-start sm:w-auto"
              >
                <Link to={`/projects/${project.id}`} className="card group block h-full overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary-100 to-indigo-100 dark:from-slate-800 dark:to-slate-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3">
                      <ProjectStatus url={project.healthUrl ?? project.url} />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{project.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 transition group-hover:gap-2 dark:text-primary-400">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {project.tags[0]}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── Live Status ───────────────────── */}
      <section className="section-padding pb-16">
        <div className="container-max">
          <StatusBoard projects={projects} isLoading={projectsLoading} />
        </div>
      </section>

      {/* ───────────────── Experience + CTA ───────────────── */}
      <section className="section-padding pb-24 pt-4">
        <div className="container-max">
          <div className="grid gap-10 rounded-3xl bg-gradient-to-br from-slate-50 to-primary-50/60 p-6 ring-1 ring-slate-100 sm:p-10 lg:grid-cols-[260px_1fr_340px] lg:items-center dark:from-slate-900 dark:to-slate-900/40 dark:ring-slate-800">
            <motion.div {...inView} variants={fadeUp}>
              <SectionEyebrow>My Journey</SectionEyebrow>
              <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">Experience</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Building impactful solutions across innovative teams.</p>
            </motion.div>

            <motion.ol {...inView} variants={stagger} className="relative space-y-6 border-l-2 border-primary-200 pl-6 dark:border-primary-500/30">
              {journey.map((job) => (
                <motion.li key={job.year} variants={fadeUp} className="relative">
                  <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-white bg-primary-600 shadow dark:border-slate-900 dark:bg-primary-400" />
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{job.company}</h3>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{job.year}</span>
                  </div>
                  <p className="text-sm font-medium text-primary-700 dark:text-primary-300">{job.title}</p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{job.description}</p>
                </motion.li>
              ))}
              <li>
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400"
                >
                  Full journey <ArrowRight className="h-4 w-4" />
                </Link>
              </li>
            </motion.ol>

            <motion.div
              {...inView}
              variants={fadeUp}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-primary-800 to-indigo-950 p-7 text-white shadow-2xl shadow-primary-900/30"
            >
              <div aria-hidden className="absolute -bottom-24 -right-16 h-56 w-56 rounded-full bg-sky-400/30 blur-2xl" />
              <div aria-hidden className="absolute -bottom-32 left-0 right-0 mx-auto h-40 w-[140%] -translate-x-[15%] rounded-[100%] border-t border-sky-300/40" />
              <div className="relative flex gap-4">
                <Zap className="h-8 w-8 shrink-0 text-sky-300" />
                <h3 className="font-display text-2xl font-bold leading-snug">Let’s build something amazing together!</h3>
              </div>
              <Link
                to="/contact"
                className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-slate-50 px-5 py-2.5 text-sm font-semibold text-primary-800 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Get in Touch <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
