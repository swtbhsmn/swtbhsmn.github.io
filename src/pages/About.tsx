import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Calendar,
  Camera,
  Code,
  Coffee,
  HeartHandshake,
  MapPin,
  Music,
  Sparkles,
  Target,
} from 'lucide-react';
import { aboutMe, certification, currentRole, profileAddress, profileName, timeline, yearOfExperience } from '../constant';
import { CtaBanner, IconBadge, PageHero, SectionHeading, fadeUp, inView, stagger } from '../components/ui/section';

const interests = [
  { icon: Code, title: 'Coding', description: 'Always learning new technologies and frameworks' },
  { icon: Coffee, title: 'Coffee', description: 'Fuel for late-night coding sessions' },
  { icon: Music, title: 'Music', description: 'Jazz and electronic music while working' },
  { icon: Camera, title: 'Photography', description: 'Capturing moments and beautiful landscapes' },
];

const values = [
  {
    icon: Target,
    title: 'Quality First',
    description: 'I believe in delivering high-quality code that is maintainable, scalable, and well-tested.',
  },
  {
    icon: Sparkles,
    title: 'Continuous Learning',
    description: 'Technology evolves rapidly, and I stay current with the latest trends and best practices.',
  },
  {
    icon: HeartHandshake,
    title: 'Collaboration',
    description: 'Great software is built by great teams. I value open communication and knowledge sharing.',
  },
];

const About = () => (
  <div className="overflow-hidden">
    <PageHero
      eyebrow="About Me"
      title={
        <>
          Engineer, builder, <span className="gradient-text">lifelong learner</span>
        </>
      }
      description={`${currentRole.title} at ${currentRole.company}, with ${yearOfExperience} years shipping products across the stack.`}
    />

    {/* Story */}
    <section className="section-padding pb-20">
      <div className="container-max grid items-center gap-12 lg:grid-cols-[1fr_420px] lg:gap-16">
        <motion.div {...inView} variants={stagger} className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {aboutMe.map((p) => (
            <motion.p key={p.slice(0, 24)} variants={fadeUp}>
              {p}
            </motion.p>
          ))}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800">
              <MapPin className="h-4 w-4 text-primary-600 dark:text-primary-400" /> {profileAddress}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800">
              <Calendar className="h-4 w-4 text-primary-600 dark:text-primary-400" /> Available for work
            </span>
            <a
              href={certification.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 transition hover:ring-primary-300 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800"
            >
              <BadgeCheck className="h-4 w-4 text-primary-600 dark:text-primary-400" /> {certification.title}
            </a>
          </motion.div>
        </motion.div>

        <motion.div {...inView} variants={fadeUp} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute inset-4 rotate-6 rounded-[2rem] bg-gradient-to-br from-primary-400 to-indigo-600 opacity-80 dark:opacity-60" />
          <img
            src="/images/SwetabhSuman.png"
            alt={profileName}
            className="relative aspect-square w-full rounded-[2rem] object-cover shadow-2xl shadow-primary-900/20"
          />
          <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white/90 px-5 py-3 shadow-xl ring-1 ring-white backdrop-blur dark:bg-slate-900/90 dark:ring-slate-800">
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-white">{yearOfExperience}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Years Experience</div>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Interests */}
    <section className="section-padding py-20">
      <div className="container-max">
        <SectionHeading eyebrow="Beyond Code" title="My Interests" description="Beyond coding, here are some things that inspire and motivate me." />
        <motion.div {...inView} variants={stagger} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((it) => (
            <motion.div key={it.title} variants={fadeUp} className="card p-6">
              <IconBadge icon={it.icon} />
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">{it.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{it.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Journey */}
    <section className="section-padding py-20">
      <div className="container-max">
        <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-primary-50/60 p-6 ring-1 ring-slate-100 sm:p-10 dark:from-slate-900 dark:to-slate-900/40 dark:ring-slate-800">
          <SectionHeading eyebrow="My Journey" title="Milestones" description="A timeline of my professional growth and key milestones." />
          <motion.ol {...inView} variants={stagger} className="relative ml-2 space-y-8 border-l-2 border-primary-200 pl-8 dark:border-primary-500/30">
            {timeline.map((item) => (
              <motion.li key={item.year + item.title} variants={fadeUp} className="relative">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-slate-50 bg-primary-600 shadow dark:border-slate-900 dark:bg-primary-400" />
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.year}</span>
                </div>
                <p className="text-sm font-semibold text-primary-700 dark:text-primary-300">{item.company}</p>
                <p className="mt-1 text-slate-600 dark:text-slate-400">{item.description}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding py-20">
      <div className="container-max">
        <SectionHeading eyebrow="Principles" title="My Values" description="The principles that guide my work and interactions." />
        <motion.div {...inView} variants={stagger} className="grid gap-5 md:grid-cols-3">
          {values.map((v) => (
            <motion.div key={v.title} variants={fadeUp} className="card p-7">
              <IconBadge icon={v.icon} />
              <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">{v.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{v.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    <section className="section-padding pb-24 pt-4">
      <div className="container-max">
        <CtaBanner description="Have a product idea, a team to join, or a problem worth solving? I’d love to hear about it." />
      </div>
    </section>
  </div>
);

export default About;
