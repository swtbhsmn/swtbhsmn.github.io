import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CtaBanner, PageHero, fadeUp } from '../components/ui/section';
import { ProjectCard, ProjectCardSkeleton, ProjectsError } from '../components/projects/ProjectCard';
import { useGetProjectsQuery } from '../store/projectsApi';

const Projects = () => {
  const { data: projects = [], isLoading, isError, refetch } = useGetProjectsQuery();
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = useMemo(() => ['All', ...Array.from(new Set(projects.map((p) => p.category)))], [projects]);

  const [spotlight, ...rest] = projects;
  const filtered = activeFilter === 'All' ? rest : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="overflow-hidden">
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Things I’ve <span className="gradient-text">built &amp; shipped</span>
          </>
        }
        description="Independent products, AI-assisted experiences, and open-source utilities—each one taken from idea to production. Status is checked live from your browser."
      />

      <section className="section-padding pb-20">
        <div className="container-max">
          {isError ? (
            <ProjectsError onRetry={refetch} />
          ) : isLoading ? (
            <div aria-busy="true" aria-label="Loading projects">
              <div className="mb-10 flex gap-2">
                {[64, 96, 112].map((w) => (
                  <div key={w} style={{ width: w }} className="h-9 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
                ))}
              </div>
              <div className="mb-8">
                <ProjectCardSkeleton large />
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <ProjectCardSkeleton key={i} />
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Filters */}
              <div className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
                {filters.map((filter) => {
                  const active = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`relative shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                        active
                          ? 'text-white'
                          : 'bg-white/80 text-slate-600 ring-1 ring-slate-200 hover:text-primary-600 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="projectFilter"
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 to-primary-500 shadow-md shadow-primary-600/30"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        />
                      )}
                      <span className="relative">{filter}</span>
                    </button>
                  );
                })}
              </div>

              {activeFilter === 'All' && spotlight && (
                <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-8">
                  <ProjectCard project={spotlight} large />
                </motion.div>
              )}

              <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filtered.map((project, i) => (
                    <motion.div
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
                      exit={{ opacity: 0, scale: 0.96 }}
                    >
                      <ProjectCard project={project} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </div>
      </section>

      <section className="section-padding pb-24">
        <div className="container-max">
          <CtaBanner title="Have a project in mind?" description="I help teams ship fast, reliable products—from first prototype to production." />
        </div>
      </section>
    </div>
  );
};

export default Projects;
