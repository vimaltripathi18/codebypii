import { Reveal } from '@/components/Reveal';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function ContactCTA() {
  const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20project.`
    : null;

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" style={{ background: '#101B17' }}>
      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #344139 30%, #344139 70%, transparent)' }}
        aria-hidden="true"
      />

      <div className="container-custom">
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-16 md:px-16 md:py-20 text-center"
          style={{ background: '#192720', border: '1px solid #344139' }}
        >
          {/* Decorative glow */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full opacity-15 blur-[80px]"
            style={{ background: '#C5F36B' }}
            aria-hidden="true"
          />

          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold mb-4 block" style={{ color: '#C5F36B' }}>
              Let's work together
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display font-bold leading-tight mb-5 max-w-2xl mx-auto" style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)', color: '#F4F2EA' }}>
              Have an idea worth building?
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg leading-relaxed mb-10 max-w-xl mx-auto" style={{ color: '#A7B4AA' }}>
              Tell us what you're working on. Let's turn it into something real.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:gap-4 hover:scale-[1.02]"
                style={{ background: '#C5F36B', color: '#101B17' }}
              >
                Start a Project
                <ArrowRight size={18} />
              </Link>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:scale-[1.02]"
                  style={{ background: 'transparent', color: '#F4F2EA', border: '1.5px solid #344139' }}
                >
                  <MessageCircle size={18} />
                  WhatsApp
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
