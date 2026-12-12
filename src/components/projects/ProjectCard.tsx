import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types/project';
import { ProjectStatus } from './ProjectStatus';

export const ProjectCard = ({ project, large = false }: { project: Project; large?: boolean }) => (
  <div className={`card group flex h-full overflow-hidden ${large ? 'flex-col lg:flex-row' : 'flex-col'}`}>
    <Link
      to={`/projects/${project.id}`}
      className={`relative block overflow-hidden bg-gradient-to-br from-primary-100 to-indigo-100 dark:from-slate-800 dark:to-slate-900 ${
        large ? 'aspect-[16/10] lg:aspect-auto lg:w-3/5' : 'aspect-[16/10]'
      }`}
    >
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute left-3 top-3">
        <ProjectStatus url={project.healthUrl ?? project.url} />
      </span>
    </Link>

    <div className={`flex flex-1 flex-col p-6 ${large ? 'lg:justify-center lg:p-10' : ''}`}>
      <span className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">{project.category}</span>
      <h3 className={`mt-1 font-display font-bold text-slate-900 dark:text-white ${large ? 'text-2xl lg:text-3xl' : 'text-lg'}`}>
        <Link to={`/projects/${project.id}`} className="hover:text-primary-600 dark:hover:text-primary-300">
          {project.title}
        </Link>
      </h3>
      <p className={`mt-2 text-slate-600 dark:text-slate-400 ${large ? '' : 'line-clamp-3 text-sm'}`}>{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition hover:gap-2.5 dark:text-primary-400"
        >
          Details <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-300"
        >
          Live <ArrowUpRight className="h-4 w-4" />
        </a>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-300"
          >
            <Github className="h-4 w-4" /> Code
          </a>
        )}
      </div>
    </div>
  </div>
);

export const ProjectCardSkeleton = ({ large = false }: { large?: boolean }) => (
  <div
    aria-hidden
    className={`card flex animate-pulse overflow-hidden hover:translate-y-0 ${large ? 'flex-col lg:flex-row' : 'flex-col'}`}
  >
    <div className={`bg-slate-200 dark:bg-slate-800 ${large ? 'aspect-[16/10] lg:aspect-auto lg:min-h-[320px] lg:w-3/5' : 'aspect-[16/10]'}`} />
    <div className="flex-1 space-y-3 p-6">
      <div className="h-3 w-20 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="flex gap-2 pt-2">
        <div className="h-6 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-6 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  </div>
);

export const ProjectsError = ({ onRetry }: { onRetry: () => void }) => (
  <div className="card flex flex-col items-center gap-3 p-10 text-center hover:translate-y-0">
    <p className="font-display text-lg font-bold text-slate-900 dark:text-white">Couldn’t load projects</p>
    <p className="text-sm text-slate-600 dark:text-slate-400">Check your connection and try again.</p>
    <button type="button" onClick={onRetry} className="btn-primary mt-2">
      Retry
    </button>
  </div>
);
