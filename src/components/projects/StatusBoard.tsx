import { motion } from 'framer-motion';
import { Activity, ArrowRight, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';
import { healthUrlOf, useProjectsHealth } from '../../store/useProjectsHealth';
import { Eyebrow, fadeUp, inView, stagger } from '../ui/section';

const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
};

const Dot = ({ state }: { state: 'checking' | 'online' | 'offline' }) => {
  const c = { checking: 'bg-slate-400', online: 'bg-emerald-500', offline: 'bg-red-500' }[state];
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0">
      {state !== 'offline' && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${c}`} />}
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${c}`} />
    </span>
  );
};

export const StatusBoard = ({ projects, isLoading }: { projects: Project[] | undefined; isLoading: boolean }) => {
  const { rows, total, online, offline, isChecking, recheckAll } = useProjectsHealth(projects);

  const summary =
    isLoading || (isChecking && online + offline === 0)
      ? { tone: 'checking' as const, text: 'Checking all projects…' }
      : offline === 0
        ? { tone: 'online' as const, text: 'All systems operational' }
        : { tone: 'offline' as const, text: `${offline} of ${total} ${offline === 1 ? 'project' : 'projects'} unreachable` };

  const banner = {
    checking: 'bg-slate-50 text-slate-700 ring-slate-200 dark:bg-slate-800/60 dark:text-slate-200 dark:ring-slate-700',
    online: 'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-500/20',
    offline: 'bg-amber-50 text-amber-900 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-500/20',
  }[summary.tone];

  return (
    <motion.div {...inView} variants={stagger} className="card overflow-hidden hover:translate-y-0">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-6 sm:p-8 dark:border-slate-800">
        <motion.div variants={fadeUp}>
          <Eyebrow>Live Status</Eyebrow>
          <h2 className="mt-2 flex items-center gap-3 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
            <Activity className="h-7 w-7 text-primary-600 dark:text-primary-400" />
            Project uptime
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Checked live from your browser, right now.</p>
        </motion.div>
        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
          <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 ${banner}`}>
            <Dot state={summary.tone} />
            {summary.text}
          </span>
          <button
            type="button"
            onClick={recheckAll}
            disabled={isChecking || isLoading}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-primary-600 transition hover:bg-primary-50 disabled:opacity-50 dark:text-primary-400 dark:hover:bg-primary-500/10"
          >
            <RefreshCw className={`h-4 w-4 ${isChecking ? 'animate-spin' : ''}`} /> Recheck all
          </button>
        </motion.div>
      </div>

      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {isLoading &&
          [0, 1, 2].map((i) => (
            <li key={i} aria-hidden className="flex animate-pulse items-center gap-4 px-6 py-4 sm:px-8">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-slate-700" />
              <span className="h-4 w-40 rounded bg-slate-200 dark:bg-slate-800" />
              <span className="ml-auto h-4 w-16 rounded bg-slate-200 dark:bg-slate-800" />
            </li>
          ))}
        {rows.map(({ project, health, isChecking: checking }) => {
          const state = checking || !health ? 'checking' : health.state;
          return (
            <motion.li key={project.id} variants={fadeUp}>
              <Link
                to={`/projects/${project.id}`}
                className="group flex items-center gap-4 px-6 py-4 transition hover:bg-slate-50 sm:px-8 dark:hover:bg-slate-800/40"
              >
                <Dot state={state} />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-900 dark:text-white">{project.title}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{hostOf(healthUrlOf(project))}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p
                    className={`text-sm font-semibold ${
                      state === 'online'
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : state === 'offline'
                          ? 'text-red-700 dark:text-red-300'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {state === 'online' ? 'Online' : state === 'offline' ? 'Down' : 'Checking…'}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">
                    {health?.state === 'online' && !checking
                      ? `${health.latencyMs} ms`
                      : health?.state === 'offline' && !checking
                        ? health.reason === 'timeout'
                          ? 'timed out'
                          : 'unreachable'
                        : ' '}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-primary-500 dark:text-slate-600" />
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
};
