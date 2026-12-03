import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Reveal } from '@/components/Reveal';
import { useProjects } from '@/hooks/useProjects';

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { projects, isLoading } = useProjects();
  const project = projects.find((item) => item.slug === slug) ?? null;

  useEffect(() => {
    if (project) {
      document.title = `${project.name} — CodeByPii`;
    } else if (!isLoading) {
      navigate('/work', { replace: true });
    }
  }, [project, isLoading, navigate]);

  if (!project) return null;

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-28 pb-16" style={{ background: '#101B17' }}>
        <div className="container-custom">
          {/* Back link */}
          <Reveal>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm mb-10 transition-colors duration-200"
              style={{ color: '#A7B4AA' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C5F36B'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#A7B4AA'; }}
            >
              <ArrowLeft size={16} />
              All Projects
            </Link>
          </Reveal>

          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={{ color: '#C5F36B' }}>
                {project.category}
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display font-bold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', color: '#F4F2EA' }}>
                {project.name}
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg leading-relaxed mb-8" style={{ color: '#A7B4AA' }}>
                {project.shortDescription}
              </p>
            </Reveal>

            {/* Meta */}
            <Reveal delay={0.25}>
              <div className="flex flex-wrap gap-6 pb-8" style={{ borderBottom: '1px solid #344139' }}>
                <div>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: '#A7B4AA' }}>Category</div>
                  <div className="text-sm font-medium" style={{ color: '#F4F2EA' }}>{project.category}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest mb-1" style={{ color: '#A7B4AA' }}>Technologies</div>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#192720', color: '#A7B4AA', border: '1px solid #344139' }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {project.projectUrl && (
                  <div>
                    <div className="text-xs uppercase tracking-widest mb-1" style={{ color: '#A7B4AA' }}>Live Project</div>
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm transition-colors duration-200"
                      style={{ color: '#C5F36B' }}
                    >
                      View Live <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Main image */}
      <section style={{ background: '#101B17' }}>
        <div className="container-custom pb-16">
          <Reveal>
            <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid #344139' }}>
              <img
                src={project.image}
                alt={`${project.name} preview`}
                className="w-full"
                style={{ maxHeight: '70vh', objectFit: 'cover' }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24" style={{ background: '#101B17' }}>
        <div className="container-custom">
          <div className="max-w-3xl">
            {/* Overview */}
            <Reveal>
              <div className="mb-12">
                <h2 className="font-display font-semibold text-xl mb-4" style={{ color: '#F4F2EA' }}>Overview</h2>
                <p className="text-base leading-relaxed" style={{ color: '#A7B4AA' }}>{project.description}</p>
              </div>
            </Reveal>

            {/* Challenge */}
            <Reveal delay={0.1}>
              <div
                className="mb-12 p-7 rounded-2xl"
                style={{ background: '#192720', border: '1px solid #344139' }}
              >
                <h2 className="font-display font-semibold text-xl mb-4" style={{ color: '#F4F2EA' }}>The Challenge</h2>
                <p className="text-base leading-relaxed" style={{ color: '#A7B4AA' }}>{project.challenge}</p>
              </div>
            </Reveal>

            {/* Solution */}
            <Reveal delay={0.15}>
              <div
                className="mb-12 p-7 rounded-2xl"
                style={{ background: '#192720', border: '1px solid #344139' }}
              >
                <h2 className="font-display font-semibold text-xl mb-4 flex items-center gap-2">
                  <span style={{ color: '#F4F2EA' }}>The Solution</span>
                  <span className="w-2 h-2 rounded-full" style={{ background: '#C5F36B' }} />
                </h2>
                <p className="text-base leading-relaxed" style={{ color: '#A7B4AA' }}>{project.solution}</p>
              </div>
            </Reveal>

            {/* CTA */}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold font-display text-sm transition-all duration-200 hover:gap-4"
                  style={{ background: '#C5F36B', color: '#101B17' }}
                >
                  Start a Similar Project
                  <ArrowUpRight size={16} />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold font-display text-sm transition-all duration-200"
                  style={{ background: 'transparent', color: '#F4F2EA', border: '1.5px solid #344139' }}
                >
                  View More Work
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
