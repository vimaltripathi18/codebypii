import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const TESTIMONIALS = [
  {
    quote:
      'We wanted to make room service easier for both our guests and our staff, and CodeByPii delivered exactly that.',
    name: 'Kesarinandan Kesarwani',
    role: 'Owner, HIT Hotels',
  },
  {
    quote:
      'CodeByPii created our digital menu website, and we’re delighted with the result. It’s easy for our customers to use and looks clean on mobile.',
    name: 'Mukesh Mishra',
    role: 'Owner, Mr. Coffee Shop',
  },
  {
    quote:
      'CodeByPii built an incredible website for HIT Films Production. It clearly organizes our audition pages, junior artist hiring, and production services. The site is fast and easy to navigate, and it has made managing our business much easier.',
    name: 'Saurabh Tiwari',
    role: 'Owner, HIT Films Production',
  },
  {
    quote:
      'The International Conference website was developed with great professionalism and attention to detail. CodeByPii understood our requirements and delivered a well-designed, user-friendly platform.',
    name: 'Manmohan Mishra',
    role: 'HOD MCA, UIM Prayagraj',
  },
  {
    quote:
      'CodeByPii helped us present the work of Sangamlal Pandey Memorial Society clearly online. The website makes it easier for visitors to understand our mission, explore our activities, and find ways to get involved. The team listened to our needs and delivered a thoughtful result.',
    name: 'Anshul Pandey',
    role: 'Sangamlal Pandey Memorial Society',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 lg:py-32" style={{ background: '#192720' }}>
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold mb-3 block" style={{ color: '#C5F36B' }}>
              Client words
            </span>
            <h2
              className="font-display font-bold leading-tight max-w-2xl"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: '#F4F2EA' }}
            >
              Good work is remembered.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm md:text-base max-w-sm" style={{ color: '#A7B4AA' }}>
              A few words from the people we’ve had the pleasure of working with.
            </p>
          </Reveal>
          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="text-sm tabular-nums mr-2" style={{ color: '#A7B4AA' }} aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous testimonial"
              className="w-11 h-11 flex items-center justify-center rounded-full transition-colors"
              style={{ color: '#F4F2EA', border: '1px solid #4a5a50', background: '#101B17' }}
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next testimonial"
              className="w-11 h-11 flex items-center justify-center rounded-full transition-colors"
              style={{ color: '#101B17', border: '1px solid #C5F36B', background: '#C5F36B' }}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <Reveal>
          <div
            className="relative h-[390px] md:h-[360px] overflow-hidden"
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            {TESTIMONIALS.map((testimonial, index) => {
              const offset = (index - activeIndex + TESTIMONIALS.length) % TESTIMONIALS.length;
              const position = offset > Math.floor(TESTIMONIALS.length / 2)
                ? offset - TESTIMONIALS.length
                : offset;
              const isActive = position === 0;

              return (
                <div key={testimonial.name} className="absolute inset-0 flex items-center justify-center">
                  <motion.figure
                    className="w-[min(48rem,82vw)] min-h-[320px] p-6 md:p-10 rounded-xl flex flex-col"
                    initial={false}
                    animate={{
                      x: `${position * 82}%`,
                      y: isActive ? 0 : 12,
                      scale: isActive ? 1 : Math.abs(position) === 1 ? 0.88 : 0.75,
                      opacity: isActive ? 1 : Math.abs(position) === 1 ? 0.38 : 0,
                    }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      background: '#101B17',
                      border: `1px solid ${isActive ? '#4a5a50' : '#344139'}`,
                      zIndex: isActive ? 2 : 1,
                      pointerEvents: isActive ? 'auto' : 'none',
                    }}
                    aria-hidden={!isActive}
                    aria-label={`Testimonial ${index + 1} of ${TESTIMONIALS.length}`}
                  >
                    <Quote size={24} strokeWidth={2.5} style={{ color: '#C5F36B' }} aria-hidden="true" />
                    <blockquote className="font-display text-base md:text-xl leading-relaxed mt-6 mb-8 flex-1" style={{ color: '#F4F2EA' }}>
                      “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="pt-5" style={{ borderTop: '1px solid #344139' }}>
                      <p className="text-sm font-semibold" style={{ color: '#F4F2EA' }}>
                        {testimonial.name}
                      </p>
                      <p className="text-xs mt-1" style={{ color: '#A7B4AA' }}>
                        {testimonial.role}
                      </p>
                    </figcaption>
                  </motion.figure>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
