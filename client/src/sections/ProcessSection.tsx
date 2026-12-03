import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Reveal } from '@/components/Reveal';
import { PROCESS_STEPS } from '@/lib/data';

export default function ProcessSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true, margin: '-100px 0px' });

  return (
    <section className="py-24 lg:py-32 overflow-hidden" style={{ background: '#101B17' }}>
      <div className="container-custom">
        {/* Header */}
        <Reveal>
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={{ color: '#C5F36B' }}>
              How we work
            </span>
            <h2 className="font-display font-bold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#F4F2EA' }}>
              A process built<br />for quality.
            </h2>
          </div>
        </Reveal>

        {/* Process steps */}
        <div className="relative" ref={lineRef}>
          {/* Desktop connecting line — base track */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px" style={{ background: '#344139' }} aria-hidden="true" />
          {/* Desktop connecting line — animated fill */}
          <motion.div
            className="hidden lg:block absolute top-8 left-0 h-px origin-left"
            style={{ background: '#C5F36B' }}
            initial={{ width: '0%' }}
            animate={lineInView ? { width: '100%' } : {}}
            transition={{ duration: 1.4, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.12} direction="up">
                <div className="relative">
                  {/* Step number circle */}
                  <div className="flex items-center gap-4 mb-5 lg:mb-6">
                    <motion.div
                      className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full font-display font-bold text-sm shrink-0"
                      style={{
                        background: '#192720',
                        border: '1.5px solid #344139',
                        color: '#C5F36B',
                      }}
                      whileInView={{ borderColor: '#C5F36B' }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.12 + 0.5 }}
                    >
                      {step.number}
                    </motion.div>
                    {/* Mobile connector */}
                    <div className="flex-1 h-px lg:hidden" style={{ background: '#344139' }} />
                  </div>

                  <h3 className="font-display font-semibold text-xl mb-3" style={{ color: '#F4F2EA' }}>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#A7B4AA' }}>
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
