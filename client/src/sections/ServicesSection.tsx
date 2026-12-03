import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Layers, Cpu, ShoppingBag, Rocket, Palette, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/Reveal';
import { loadManagedServices } from '@/lib/adminContent';

const ICONS: Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  Code2, Layers, Cpu, ShoppingBag, Rocket, Palette,
};

export default function ServicesSection() {
  const [services] = useState(loadManagedServices);

  return (
    <section className="py-24 lg:py-32" style={{ background: '#F4F2EA' }}>
      <div className="container-custom">
        {/* Header */}
        <Reveal>
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={{ color: '#101B17', opacity: 0.5 }}>
              What we do
            </span>
            <h2 className="font-display font-bold leading-tight mb-5" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#101B17' }}>
              Full-service digital studio.
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: '#5a6b60' }}>
              From initial concept to shipped product — we handle design and development together, so nothing gets lost in translation.
            </p>
          </div>
        </Reveal>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon];
            const isLast = i === services.length - 1;
            return (
              <Reveal key={service.id} delay={i * 0.08} className={isLast && services.length % 3 !== 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <motion.div
                  className="group h-full p-7 rounded-2xl cursor-default"
                  style={{
                    background: '#fff',
                    border: '1.5px solid #e0ddd4',
                    transition: 'all 0.25s ease',
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: '0 20px 60px rgba(16, 27, 23, 0.1)',
                    borderColor: '#101B17',
                  }}
                >
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-[#101B17]"
                    style={{ background: '#F4F2EA' }}
                  >
                    {Icon && (
                      <span className="transition-colors duration-300 group-hover:text-lime-400" style={{ color: '#101B17' }}>
                        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-semibold text-lg mb-3" style={{ color: '#101B17' }}>
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: '#5a6b60' }}>
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <ul className="space-y-1.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm" style={{ color: '#5a6b60' }}>
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#C5F36B', border: '1px solid #aad657' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* CTA */}
        <Reveal delay={0.3} className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:gap-4"
            style={{ background: '#101B17', color: '#F4F2EA' }}
          >
            See all services
            <ArrowRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
