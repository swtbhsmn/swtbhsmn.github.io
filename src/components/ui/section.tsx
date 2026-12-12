import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { techStack } from '../../constant';

/* ───────────── motion presets ───────────── */

export const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export const inView = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: '-60px' },
} as const;

/* ───────────── building blocks ───────────── */

export const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="eyebrow">
    <span className="h-0.5 w-6 rounded-full bg-primary-600 dark:bg-primary-400" />
    {children}
  </span>
);

/** Soft blue glow + wave that sits behind the top of every page. */
export const HeroBackdrop = () => (
  <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-primary-50 via-white to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-950" />
    <div className="absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-primary-300/40 blur-3xl dark:bg-primary-700/25" />
    <div className="absolute left-[-15%] top-24 h-[360px] w-[360px] rounded-full bg-sky-200/50 blur-3xl dark:bg-indigo-800/20" />
    <svg
      className="absolute bottom-0 left-0 w-full text-white dark:text-slate-950"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
    >
      <path fill="currentColor" d="M0,64 C360,140 720,0 1080,48 C1260,72 1380,96 1440,88 L1440,120 L0,120 Z" />
    </svg>
  </div>
);

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  align?: 'left' | 'center';
};

export const PageHero = ({ eyebrow, title, description, children, align = 'left' }: PageHeroProps) => (
  <section className="relative pb-16 pt-28 lg:pb-20 lg:pt-36">
    <HeroBackdrop />
    <div className="container-wide">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
      >
        <motion.div variants={fadeUp}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </motion.div>
        <motion.h1
          variants={fadeUp}
          className="mt-3 text-4xl font-extrabold leading-[1.08] text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            variants={fadeUp}
            className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {description}
          </motion.p>
        )}
        {children && (
          <motion.div variants={fadeUp} className="mt-8">
            {children}
          </motion.div>
        )}
      </motion.div>
    </div>
  </section>
);

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
};

export const SectionHeading = ({ eyebrow, title, description, action }: SectionHeadingProps) => (
  <motion.div {...inView} variants={fadeUp} className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl dark:text-white">{title}</h2>
      {description && <p className="mt-3 text-slate-600 dark:text-slate-400">{description}</p>}
    </div>
    {action}
  </motion.div>
);

/** Icon chip used in cards (light tint in light mode, glassy in dark). */
export const IconBadge = ({ icon: Icon, className = '' }: { icon: React.ElementType; className?: string }) => (
  <span
    className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600 ring-1 ring-primary-100 dark:bg-primary-500/10 dark:text-primary-300 dark:ring-primary-500/20 ${className}`}
  >
    <Icon className="h-6 w-6" />
  </span>
);

type Tech = (typeof techStack)[number];

export const TechIcon = ({ tech, size = 'md' }: { tech: Tech; size?: 'sm' | 'md' }) => {
  const wide = 'wide' in tech && tech.wide;
  const mono = 'mono' in tech && tech.mono;
  const box = size === 'sm' ? 'h-11 w-11 sm:h-12 sm:w-12' : 'h-14 w-14 sm:h-16 sm:w-16';
  const img = size === 'sm' ? (wide ? 'w-9' : 'h-6 w-6') : wide ? 'w-11' : 'h-8 w-8';
  return (
    <div className={`icon-tile ${box}`} title={tech.name}>
      <img
        src={tech.icon}
        alt={tech.name}
        loading="lazy"
        className={`${img} object-contain ${mono ? 'dark:brightness-0 dark:invert' : ''}`}
      />
    </div>
  );
};

/** The "Let's build something amazing together!" banner. */
export const CtaBanner = ({
  title = 'Let’s build something amazing together!',
  description,
  to = '/contact',
  label = 'Get in Touch',
}: {
  title?: string;
  description?: string;
  to?: string;
  label?: string;
}) => (
  <motion.div
    {...inView}
    variants={fadeUp}
    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-700 via-primary-800 to-indigo-950 p-8 text-white shadow-2xl shadow-primary-900/30 sm:p-12"
  >
    <div aria-hidden className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-sky-400/30 blur-3xl" />
    <div aria-hidden className="absolute -bottom-40 left-1/2 h-56 w-[140%] -translate-x-1/2 rounded-[100%] border-t border-sky-300/40" />
    <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="flex gap-4">
        <Zap className="h-9 w-9 shrink-0 text-sky-300" />
        <div>
          <h2 className="font-display text-2xl font-bold leading-snug sm:text-3xl">{title}</h2>
          {description && <p className="mt-2 max-w-xl text-primary-100/90">{description}</p>}
        </div>
      </div>
      <Link
        to={to}
        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-slate-50 px-6 py-3 text-sm font-semibold text-primary-800 transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        {label} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </motion.div>
);
