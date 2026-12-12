import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Layers, Tag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CtaBanner, Eyebrow, HeroBackdrop, fadeUp, stagger } from '../components/ui/section';
import { ProjectCard, ProjectsError } from '../components/projects/ProjectCard';
import { ProjectStatus } from '../components/projects/ProjectStatus';
import { useGetProjectsQuery, useProject } from '../store/projectsApi';

const hostOf = (url: string) => {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
};

const ProjectDetail = () => {
  const { id } = useParams();
  const { project, isLoading, isError, refetch } = useProject(id);
  const { data: all = [] } = useGetProjectsQuery();
  const others = all.filter((p) => p.id !== id).slice(0, 3);

  if (isError) {
    return (
      <div className="section-padding pb-24 pt-32">
        <div className="container-max">
          <ProjectsError onRetry={refetch} />
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div aria-busy="true" className="section-padding pb-24 pt-32">
        <div className="container-max animate-pulse space-y-6">
          <div className="h-4 w-32 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-12 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="aspect-[16/9] w-full rounded-3xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="section-padding pb-24 pt-36">
        <div className="container-max text-center">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Project not found</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">It may have been renamed or removed.</p>
          <Link to="/projects" className="btn-primary mt-6 inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <section className="relative pb-12 pt-28 lg:pt-32">
        <HeroBackdrop />
        <div className="container-wide">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp}>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-300"
              >
                <ArrowLeft className="h-4 w-4" /> All projects
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-6">
              <Eyebrow>{project.category}</Eyebrow>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mt-2 text-4xl font-extrabold leading-[1.08] text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              {project.title}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {project.description}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2">
                Visit live site <ArrowUpRight className="h-5 w-5" />
              </a>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center justify-center gap-2">
                  <Github className="h-5 w-5" /> View source
                </a>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding pb-20">
        <div className="container-max grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="space-y-8">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-3xl bg-white shadow-2xl shadow-primary-900/10 ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800"
            >
              <div className="flex items-center gap-1.5 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 truncate rounded-md bg-slate-100 px-3 py-0.5 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {hostOf(project.url)}
                </span>
              </div>
              <img src={project.image} alt={project.title} className="w-full transition-transform duration-700 group-hover:scale-[1.02]" />
            </a>

            {project.details && project.details.length > 0 && (
              <div className="card p-6 hover:translate-y-0 sm:p-8">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">About this project</h2>
                <div className="mt-4 space-y-4 leading-7 text-slate-600 dark:text-slate-300">
                  {project.details.map((d) => (
                    <p key={d.slice(0, 32)}>{d}</p>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6 hover:translate-y-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Live status</p>
              <div className="mt-3">
                <ProjectStatus url={project.healthUrl ?? project.url} variant="detail" />
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-400 dark:text-slate-500">
                Checked from your browser against {hostOf(project.healthUrl ?? project.url)}.
              </p>
            </div>

            <div className="card space-y-5 p-6 hover:translate-y-0">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Layers className="h-3.5 w-3.5" /> Category
                </p>
                <p className="mt-1 font-semibold text-slate-900 dark:text-white">{project.category}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Tag className="h-3.5 w-3.5" /> Tech stack
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span key={t} className="skill-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Links</p>
                <ul className="mt-2 space-y-2 text-sm">
                  <li>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-primary-600 hover:underline dark:text-primary-400">
                      {hostOf(project.demo)} <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  {project.github && (
                    <li>
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-primary-600 hover:underline dark:text-primary-400">
                        <Github className="h-3.5 w-3.5" /> Source code
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section-padding pb-20">
          <div className="container-max">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <Eyebrow>Keep exploring</Eyebrow>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">More projects</h2>
              </div>
              <Link to="/projects" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-primary-400">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding pb-24">
        <div className="container-max">
          <CtaBanner title="Want something like this built?" />
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
