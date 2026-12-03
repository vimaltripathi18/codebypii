import { useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { DESIGN_WORK } from '@/lib/data';
import { useProjects } from '@/hooks/useProjects';
import type { Project, ProjectDiscipline } from '@/lib/types';

function ProjectCard({ project, index, discipline }: { project: Project; index: number; discipline: ProjectDiscipline }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const isLarge = index === 0;

  return (
    <Reveal delay={index * 0.1} className={isLarge ? 'md:col-span-2' : ''}>
      <Link to={`/work/${project.slug}`} className="block group">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
          className="relative overflow-hidden rounded-2xl"
          style={{
            background: '#192720',
            border: '1px solid #344139',
            transition: 'border-color 0.2s',
          }}
          whileHover={{ borderColor: '#4a5a50', scale: 1.005 }}
          transition={{ duration: 0.3 }}
        >
          {/* Image */}
          <div
            className="relative overflow-hidden"
            style={{ aspectRatio: isLarge ? '16/8' : '16/10' }}
          >
            <motion.img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover"
              onError={(event) => {
                event.currentTarget.src = '/logo2.png';
              }}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              loading={index < 2 ? 'eager' : 'lazy'}
            />
            {/* Hover overlay */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'rgba(16, 27, 23, 0.6)', backdropFilter: 'blur(4px)' }}
            >
              <div
                className="flex items-center justify-center w-14 h-14 rounded-full font-semibold"
                style={{ background: '#C5F36B', color: '#101B17' }}
              >
                <ArrowUpRight size={22} />
              </div>
            </motion.div>
          </div>

          {/* Info */}
          <div className="p-6">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <span className="text-xs uppercase tracking-widest font-semibold mb-2 block" style={{ color: '#C5F36B' }}>
                  {discipline} · {project.category}
                </span>
                <h3 className="font-display font-semibold text-xl" style={{ color: '#F4F2EA' }}>
                  {project.name}
                </h3>
              </div>
              <div
                className="flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ background: '#344139', color: '#A7B4AA' }}
              >
                <ArrowUpRight size={16} />
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#A7B4AA' }}>
              {project.shortDescription}
            </p>
            {discipline === 'Development' && (
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{ background: '#101B17', color: '#A7B4AA', border: '1px solid #344139' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </Link>
    </Reveal>
  );
}

function DesignWorkCard({ item, index }: { item: (typeof DESIGN_WORK)[number]; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <figure
        className="h-full overflow-hidden rounded-2xl"
        style={{ background: '#192720', border: '1px solid #344139' }}
      >
        <div className="aspect-[4/5] overflow-hidden" style={{ background: '#101B17' }}>
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-contain transition-transform duration-500 hover:scale-[1.03]"
            loading={index < 2 ? 'eager' : 'lazy'}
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
      </figure>
    </Reveal>
  );
}

export default function SelectedWork() {
  const { projects, error } = useProjects();
  const [discipline, setDiscipline] = useState<ProjectDiscipline>('Design');
  const featured = projects
    .filter((project) => {
      if (!project.featured) return false;
      const showcaseDisciplines = project.showcaseDisciplines?.length
        ? project.showcaseDisciplines
        : project.disciplines?.length
          ? project.disciplines
          : ['Design', 'Development'];
      return showcaseDisciplines.includes(discipline);
    })
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);
  const featuredDesign = DESIGN_WORK.slice(0, 4);

  return (
    <section className="py-24 lg:py-32" style={{ background: '#101B17' }}>
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal>
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={{ color: '#C5F36B' }}>
                Design & Development
              </span>
              <h2 className="font-display font-bold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#F4F2EA' }}>
                Thoughtful design.<br />Careful engineering.
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 group shrink-0"
              style={{ color: '#A7B4AA' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C5F36B'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#A7B4AA'; }}
            >
              View all projects
              <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Show selected work by discipline">
          {(['Design', 'Development'] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={discipline === item}
              onClick={() => setDiscipline(item)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={{
                background: discipline === item ? '#C5F36B' : '#192720',
                color: discipline === item ? '#101B17' : '#A7B4AA',
                border: `1px solid ${discipline === item ? '#C5F36B' : '#344139'}`,
              }}
            >
              {item}
            </button>
          ))}
          <p className="self-center text-sm ml-1" style={{ color: '#A7B4AA' }}>
            {discipline === 'Design'
              ? 'Campaign artwork and visual design from our current portfolio.'
              : 'The platforms, features, and technology behind our current projects.'}
          </p>
        </div>
        {error && (
          <p className="text-sm mb-5" role="status" style={{ color: '#A7B4AA' }}>
            Projects could not be refreshed from the server. Showing the saved portfolio instead.
          </p>
        )}

        {/* Grid */}
        <div className={`grid ${discipline === 'Design' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'} gap-5`}>
          {discipline === 'Design'
            ? featuredDesign.map((item, index) => (
                <DesignWorkCard key={item.id} item={item} index={index} />
              ))
            : featured.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} discipline={discipline} />
              ))}
        </div>
      </div>
    </section>
  );
}
