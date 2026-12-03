import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Reveal } from '@/components/Reveal';
import { DESIGN_WORK } from '@/lib/data';
import { useProjects } from '@/hooks/useProjects';
import type { Project, ProjectDiscipline } from '@/lib/types';

const DISCIPLINES: Array<'All Work' | ProjectDiscipline> = ['All Work', 'Design', 'Development'];

export default function Work() {
  const { projects, error } = useProjects();
  const [activeDiscipline, setActiveDiscipline] = useState<(typeof DISCIPLINES)[number]>('All Work');
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Graphic Design', ...Array.from(new Set(projects.map((project) => project.category)))];

  const filteredProjects = [...projects].sort((a, b) => a.order - b.order).filter((project) => {
    const matchesDiscipline = activeDiscipline === 'All Work'
      || (project.disciplines ?? ['Design', 'Development']).includes(activeDiscipline);
    const matchesCategory = activeCategory !== 'Graphic Design'
      && (activeCategory === 'All' || project.category === activeCategory);
    return matchesDiscipline && matchesCategory;
  });
  const filteredDesignWork = activeDiscipline !== 'Development'
    && (activeCategory === 'All' || activeCategory === 'Graphic Design')
    ? DESIGN_WORK
    : [];

  useEffect(() => {
    document.title = 'Work — CodeByPii';
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16" style={{ background: '#101B17' }}>
        <div className="container-custom">
          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold mb-4 block" style={{ color: '#C5F36B' }}>
              Portfolio
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display font-bold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: '#F4F2EA' }}>
              Design that feels right.<br />Development that works.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg max-w-xl" style={{ color: '#A7B4AA' }}>
              Explore the visual craft and engineering behind our websites, digital products, and web applications.
            </p>
          </Reveal>
          {error && (
            <p className="mt-4 text-sm" role="status" style={{ color: '#A7B4AA' }}>
              {error} Showing the saved portfolio instead.
            </p>
          )}

          {/* Discipline filters */}
          <Reveal delay={0.25}>
            <div className="flex flex-wrap gap-2 mt-10" role="group" aria-label="Filter work by discipline">
              {DISCIPLINES.map((discipline) => (
                <button
                  key={discipline}
                  type="button"
                  aria-pressed={activeDiscipline === discipline}
                  onClick={() => setActiveDiscipline(discipline)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                  style={{
                    background: activeDiscipline === discipline ? '#C5F36B' : '#192720',
                    color: activeDiscipline === discipline ? '#101B17' : '#A7B4AA',
                    border: `1px solid ${activeDiscipline === discipline ? '#C5F36B' : '#344139'}`,
                  }}
                >
                  {discipline}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Category filters */}
          <Reveal delay={0.3}>
            <div className="flex flex-wrap gap-2 mt-4" role="group" aria-label="Filter work by project category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                  style={{
                    background: activeCategory === cat ? '#C5F36B' : '#192720',
                    color: activeCategory === cat ? '#101B17' : '#A7B4AA',
                    border: `1px solid ${activeCategory === cat ? '#C5F36B' : '#344139'}`,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Design showcase */}
      {filteredDesignWork.length > 0 && (
        <section className="pb-16" style={{ background: '#101B17' }}>
          <div className="container-custom">
            <Reveal>
              <h2 className="font-display font-bold text-2xl mb-8" style={{ color: '#F4F2EA' }}>
                Graphic design
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredDesignWork.map((item, index) => (
                <DesignWorkCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects grid */}
      <section className="pb-32" style={{ background: '#101B17' }}>
        <div className="container-custom">
          {filteredProjects.length > 0 && (
            <>
              {filteredDesignWork.length > 0 && (
                <Reveal>
                  <h2 className="font-display font-bold text-2xl mb-8" style={{ color: '#F4F2EA' }}>
                    Digital projects
                  </h2>
                </Reveal>
              )}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                layout
              >
                {filteredProjects.map((project, i) => (
                  <WorkCard
                    key={project.slug}
                    project={project}
                    index={i}
                    discipline={activeDiscipline === 'All Work' ? undefined : activeDiscipline}
                  />
                ))}
              </motion.div>
            </>
          )}

          {filteredProjects.length === 0 && filteredDesignWork.length === 0 && (
            <div className="text-center py-20" style={{ color: '#A7B4AA' }}>
              No projects in this category yet.
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}

function DesignWorkCard({ item, index }: { item: (typeof DESIGN_WORK)[number]; index: number }) {
  return (
    <motion.figure
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="overflow-hidden rounded-2xl"
      style={{ background: '#192720', border: '1px solid #344139' }}
    >
      <div className="aspect-[4/5] overflow-hidden" style={{ background: '#101B17' }}>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-contain transition-transform duration-500 hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <figcaption className="p-5">
        <span className="text-xs uppercase tracking-widest font-semibold mb-2 block" style={{ color: '#C5F36B' }}>
          Graphic Design
        </span>
        <h3 className="font-display font-semibold text-base mb-2" style={{ color: '#F4F2EA' }}>
          {item.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: '#A7B4AA' }}>
          {item.description}
        </p>
      </figcaption>
    </motion.figure>
  );
}

function WorkCard({ project, index, discipline }: { project: Project; index: number; discipline?: ProjectDiscipline }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
    >
      <Link to={`/work/${project.slug}`} className="block group">
        <div
          className="rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.01]"
          style={{ background: '#192720', border: '1px solid #344139' }}
        >
          {/* Image */}
          <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.src = '/logo2.png';
              }}
            />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
              style={{ background: 'rgba(16,27,23,0.6)', backdropFilter: 'blur(4px)' }}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: '#C5F36B' }}>
                <ArrowUpRight size={22} style={{ color: '#101B17' }} />
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-6">
            <span className="text-xs uppercase tracking-widest font-semibold mb-2 block" style={{ color: '#C5F36B' }}>
              {discipline ? `${discipline} · ${project.category}` : project.category}
            </span>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display font-semibold text-lg mb-2" style={{ color: '#F4F2EA' }}>
                  {project.name}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#A7B4AA' }}>
                  {project.shortDescription}
                </p>
              </div>
              <ArrowUpRight size={18} className="shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: '#A7B4AA' }} />
            </div>

            {discipline === 'Development' && (
              <div className="flex flex-wrap gap-2 mt-4">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-xs px-2.5 py-1 rounded-full" style={{ background: '#101B17', color: '#A7B4AA', border: '1px solid #344139' }}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
