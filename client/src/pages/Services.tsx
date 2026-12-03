import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Layers, Cpu, ShoppingBag, Rocket, Palette, Check } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Reveal } from '@/components/Reveal';
import { loadManagedServices } from '@/lib/adminContent';

const ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number; style?: React.CSSProperties }>> = {
  Code2, Layers, Cpu, ShoppingBag, Rocket, Palette,
};

export default function Services() {
  const [services] = useState(loadManagedServices);

  useEffect(() => {
    document.title = 'Services — CodeByPii';
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20" style={{ background: '#101B17' }}>
        <div className="container-custom max-w-4xl">
          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold mb-4 block" style={{ color: '#C5F36B' }}>
              Services
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display font-bold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', color: '#F4F2EA' }}>
              What we build,<br />and how.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg leading-relaxed max-w-xl" style={{ color: '#A7B4AA' }}>
              We're a small studio with a focused range of services. We work with businesses and founders who value quality over volume.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services detail */}
      <section className="pb-24" style={{ background: '#101B17' }}>
        <div className="container-custom">
          <div className="space-y-6">
            {services.map((service, i) => {
              const Icon = ICONS[service.icon];
              return (
                <Reveal key={service.id} delay={i * 0.08}>
                  <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 rounded-2xl"
                    style={{ background: '#192720', border: '1px solid #344139' }}
                  >
                    {/* Left */}
                    <div>
                      <div className="flex items-center gap-4 mb-5">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: '#101B17' }}
                        >
                          {Icon && <Icon size={22} strokeWidth={1.75} style={{ color: '#C5F36B' }} />}
                        </div>
                        <span className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#A7B4AA' }}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h2 className="font-display font-bold text-2xl mb-4" style={{ color: '#F4F2EA' }}>
                        {service.title}
                      </h2>
                      <p className="text-base leading-relaxed" style={{ color: '#A7B4AA' }}>
                        {service.description}
                      </p>
                    </div>

                    {/* Right: Deliverables */}
                    <div>
                      <h3 className="text-xs uppercase tracking-widest font-semibold mb-5" style={{ color: '#A7B4AA' }}>
                        What's included
                      </h3>
                      <ul className="space-y-3">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-3 text-base" style={{ color: '#F4F2EA' }}>
                            <span
                              className="flex items-center justify-center w-5 h-5 rounded-full shrink-0"
                              style={{ background: '#C5F36B' }}
                            >
                              <Check size={12} style={{ color: '#101B17' }} strokeWidth={3} />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* CTA */}
          <Reveal delay={0.3} className="mt-16 text-center">
            <div
              className="inline-block p-8 md:p-12 rounded-3xl max-w-2xl w-full"
              style={{ background: '#192720', border: '1px solid #344139' }}
            >
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-4" style={{ color: '#F4F2EA' }}>
                Not sure what you need?
              </h2>
              <p className="mb-7" style={{ color: '#A7B4AA' }}>
                Tell us about your project and we'll help you figure out the right approach.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/price-calculator"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:gap-4"
                  style={{ background: '#C5F36B', color: '#101B17' }}
                >
                  Estimate your project
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:gap-4"
                  style={{ border: '1px solid #344139', color: '#F4F2EA' }}
                >
                  Get in touch
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
