import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Users, Zap, Heart, Shield } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Reveal } from '@/components/Reveal';
import { FOUNDERS, PROCESS_STEPS } from '@/lib/data';

const VALUES = [
  {
    icon: Zap,
    title: 'Speed with quality',
    description: 'We work efficiently without cutting corners. Fast delivery means nothing if the work isn\'t right.',
  },
  {
    icon: Heart,
    title: 'Work we\'re proud of',
    description: 'We only take on projects we can do justice to. Quality over volume, every time.',
  },
  {
    icon: Users,
    title: 'Real collaboration',
    description: 'You work directly with the people building your product — not an account manager.',
  },
  {
    icon: Shield,
    title: 'No surprises',
    description: 'Clear communication, honest timelines, and consistent updates throughout the project.',
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About — CodeByPii';
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ background: '#101B17' }}>
        <div className="container-custom">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-xs uppercase tracking-widest font-semibold mb-4 block" style={{ color: '#C5F36B' }}>
                About CodeByPii
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display font-bold leading-tight mb-7" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: '#F4F2EA' }}>
                A studio built on craft<br />and honesty.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-lg leading-relaxed mb-5" style={{ color: '#A7B4AA' }}>
                CodeByPii is a team of 8 people bringing design and development together to create websites, software, and digital products.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="text-lg leading-relaxed" style={{ color: '#A7B4AA' }}>
                We started the studio because we believe the best digital products are built by people who care equally about how something looks and how it works. Design and development are inseparable — so we keep them together.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-20" style={{ background: '#192720', borderTop: '1px solid #344139' }}>
        <div className="container-custom">
          <Reveal>
            <h2 className="font-display font-bold text-2xl mb-12" style={{ color: '#F4F2EA' }}>
              The founders
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FOUNDERS.map((founder, i) => (
              <Reveal key={founder.name} delay={i * 0.1} className="h-full">
                <div
                  className="h-full min-h-[300px] p-8 rounded-2xl flex flex-col"
                  style={{ background: '#101B17', border: '1px solid #344139' }}
                >
                  {/* Avatar */}
                  <div
                    className="w-20 h-20 rounded-2xl mb-6 flex items-center justify-center"
                    style={{ background: '#192720', border: '1px solid #344139' }}
                  >
                    <Users size={28} style={{ color: '#A7B4AA' }} />
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-1" style={{ color: '#F4F2EA' }}>
                    {founder.name}
                  </h3>
                  <p className="text-sm mb-5" style={{ color: '#C5F36B' }}>{founder.role}</p>
                  <p className="text-base leading-relaxed" style={{ color: '#A7B4AA' }}>{founder.bio}</p>
                  {founder.portfolioUrl && (
                    <a
                      href={founder.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold transition-colors hover:text-white"
                      style={{ color: '#C5F36B' }}
                    >
                      View portfolio
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: '#F4F2EA' }}>
        <div className="container-custom">
          <Reveal>
            <h2 className="font-display font-bold text-2xl mb-12" style={{ color: '#101B17' }}>
              How we work
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUES.map((value, i) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={i * 0.08}>
                  <div
                    className="p-6 rounded-2xl"
                    style={{ background: '#fff', border: '1.5px solid #e0ddd4' }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                      style={{ background: '#F4F2EA' }}
                    >
                      <Icon size={20} style={{ color: '#101B17' }} strokeWidth={1.75} />
                    </div>
                    <h3 className="font-display font-semibold text-base mb-2" style={{ color: '#101B17' }}>
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#5a6b60' }}>
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20" style={{ background: '#101B17', borderTop: '1px solid #344139' }}>
        <div className="container-custom">
          <Reveal>
            <h2 className="font-display font-bold text-2xl mb-12" style={{ color: '#F4F2EA' }}>
              Our process
            </h2>
          </Reveal>

          <div className="space-y-5">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08}>
                <div
                  className="flex gap-6 p-7 rounded-2xl"
                  style={{ background: '#192720', border: '1px solid #344139' }}
                >
                  <div
                    className="font-display font-bold text-sm w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: '#101B17', color: '#C5F36B', border: '1.5px solid #344139' }}
                  >
                    {step.number}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2" style={{ color: '#F4F2EA' }}>
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: '#A7B4AA' }}>
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: '#101B17' }}>
        <div className="container-custom text-center">
          <Reveal>
            <h2 className="font-display font-bold text-3xl mb-5" style={{ color: '#F4F2EA' }}>
              Ready to work together?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:gap-4"
              style={{ background: '#C5F36B', color: '#101B17' }}
            >
              Start a Project
              <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
