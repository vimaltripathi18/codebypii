import { Reveal } from '@/components/Reveal';
import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import { FOUNDERS } from '@/lib/data';

function FounderCard({ name, role, bio, portfolioUrl }: { name: string; role: string; bio: string; portfolioUrl?: string }) {
  return (
    <div
      className="h-full min-h-[280px] p-7 rounded-2xl flex flex-col"
      style={{ background: '#192720', border: '1px solid #344139' }}
    >
      {/* Avatar placeholder */}
      <div
        className="w-16 h-16 rounded-2xl mb-5 flex items-center justify-center"
        style={{ background: '#344139' }}
      >
        <Users size={24} style={{ color: '#A7B4AA' }} />
      </div>
      <h3 className="font-display font-semibold text-lg mb-1" style={{ color: '#F4F2EA' }}>
        {name}
      </h3>
      <p className="text-sm mb-4" style={{ color: '#C5F36B' }}>{role}</p>
      <p className="text-sm leading-relaxed" style={{ color: '#A7B4AA' }}>{bio}</p>
      {portfolioUrl && (
        <a
          href={portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold transition-colors hover:text-white"
          style={{ color: '#C5F36B' }}
        >
          View portfolio
          <ArrowRight size={14} />
        </a>
      )}
    </div>
  );
}

export default function AboutSection() {
  return (
    <section className="py-24 lg:py-32" style={{ background: '#F4F2EA' }}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Content */}
          <div>
            <Reveal>
              <span className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={{ color: '#101B17', opacity: 0.5 }}>
                The studio
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display font-bold leading-tight mb-7" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#101B17' }}>
                Design and development,<br />together from day one.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-base leading-relaxed mb-5" style={{ color: '#5a6b60' }}>
                CodeByPii is a team of 8 people working across design and development. We bring visual craft and technical rigour together on every project we take on.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="text-base leading-relaxed mb-8" style={{ color: '#5a6b60' }}>
                Most agencies hand off design to a developer as an afterthought. We don't work that way. Design and development thinking happen in parallel from the beginning — which means fewer surprises, faster decisions, and products that actually work as intended.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold font-display text-sm transition-all duration-200 hover:gap-4"
                style={{ background: '#101B17', color: '#F4F2EA' }}
              >
                More about us
                <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          {/* Right: Founder cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FOUNDERS.map((founder, i) => (
              <Reveal key={founder.name} delay={i * 0.1 + 0.2} className="h-full">
                <FounderCard {...founder} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
