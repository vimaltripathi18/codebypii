import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useRef } from 'react';

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotlightX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const spotlightY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  };

  return (
    <section
      ref={ref}
      className="relative min-h-[720px] lg:min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: '#101B17', paddingTop: '80px' }}
      onPointerMove={handlePointerMove}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#C5F36B 1px, transparent 1px), linear-gradient(90deg, #C5F36B 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Subtle glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-[120px]"
        style={{ background: '#C5F36B' }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute w-[420px] h-[420px] rounded-full pointer-events-none opacity-[0.07] blur-[90px]"
        style={{
          background: '#C5F36B',
          x: useTransform(spotlightX, (value) => value - 210),
          y: useTransform(spotlightY, (value) => value - 210),
        }}
        aria-hidden="true"
      />

      <motion.div style={{ y, opacity }} className="container-custom relative z-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] items-center gap-14 lg:gap-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-px" style={{ background: '#C5F36B' }} />
            <span className="text-xs font-semibold uppercase tracking-widest font-display" style={{ color: '#C5F36B' }}>
              Digital Agency — est. 2024
            </span>
          </motion.div>

          {/* Headline — word-by-word stagger */}
          <h1 className="font-display font-bold leading-[1.05] tracking-tight mb-6" style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="block"
              style={{ color: '#F4F2EA' }}
            >
              We turn
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="block"
            >
              <span style={{ color: '#C5F36B' }}>ambitious ideas</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="block"
              style={{ color: '#F4F2EA' }}
            >
              into digital
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="block"
              style={{ color: '#F4F2EA' }}
            >
              experiences.
            </motion.span>
          </h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-base md:text-lg leading-relaxed mb-8 max-w-xl"
            style={{ color: '#A7B4AA' }}
          >
            Websites, software, and digital products designed and developed with purpose.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:gap-4 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: '#C5F36B', color: '#101B17' }}
            >
              Start a Project
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: 'transparent', color: '#F4F2EA', border: '1.5px solid #344139' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#A7B4AA'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#344139'; }}
            >
              Explore Our Work
            </Link>
          </motion.div>

          {/* Studio principles */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-wrap gap-x-7 gap-y-3 mt-10 lg:mt-12 pt-6"
            style={{ borderTop: '1px solid #344139' }}
          >
            {[
              'Strategy',
              'Design',
              'Development',
            ].map((label, i) => (
              <div key={label} className="flex items-center gap-2 text-sm" style={{ color: '#A7B4AA' }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: i === 0 ? '#C5F36B' : '#344139' }} />
                {label}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30, rotateY: -4 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden sm:block"
          style={{ perspective: '1400px' }}
        >
          <div
            className="relative overflow-hidden rounded-[22px] p-2"
            style={{ background: '#192720', border: '1px solid #344139', boxShadow: '0 40px 100px rgba(0,0,0,.28)' }}
          >
            <div className="rounded-[16px] overflow-hidden" style={{ background: '#F4F2EA' }}>
              <div className="h-11 px-4 flex items-center justify-between" style={{ borderBottom: '1px solid #dddacf' }}>
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ background: '#101B17' }} />
                  <span className="w-2 h-2 rounded-full" style={{ background: '#A7B4AA' }} />
                  <span className="w-2 h-2 rounded-full" style={{ background: '#C5F36B' }} />
                </div>
                <span className="text-[9px] font-semibold tracking-widest" style={{ color: '#6a786f' }}>CODEBYPII / STUDIO</span>
              </div>
              <div className="grid grid-cols-[54px_1fr] min-h-[390px] lg:min-h-[430px]">
                <div className="py-5 flex flex-col items-center gap-4" style={{ background: '#101B17' }}>
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: i === 0 ? '#C5F36B' : '#192720' }}>
                      <span className="block w-2.5 h-2.5 rounded-sm" style={{ background: i === 0 ? '#101B17' : '#A7B4AA' }} />
                    </div>
                  ))}
                </div>
                <div className="p-5 lg:p-7">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-[9px] uppercase tracking-widest mb-1" style={{ color: '#7e8d83' }}>Overview</p>
                      <p className="font-display font-bold text-lg" style={{ color: '#101B17' }}>Project pulse</p>
                    </div>
                    <div className="px-3 py-1.5 rounded-full text-[9px] font-semibold" style={{ background: '#101B17', color: '#C5F36B' }}>LIVE</div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {['01', '02', '03'].map((n, i) => (
                      <div key={n} className="rounded-xl p-3" style={{ background: i === 0 ? '#C5F36B' : '#ebe8de' }}>
                        <p className="text-[8px] uppercase tracking-wider mb-3" style={{ color: i === 0 ? '#365024' : '#7e8d83' }}>Status</p>
                        <p className="font-display font-bold text-xl" style={{ color: '#101B17' }}>{n}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl p-4 mb-4" style={{ border: '1px solid #dddacf' }}>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[9px] uppercase tracking-widest" style={{ color: '#7e8d83' }}>Weekly activity</span>
                      <span className="text-[9px]" style={{ color: '#101B17' }}>•••</span>
                    </div>
                    <div className="h-24 flex items-end gap-2">
                      {[42, 68, 52, 82, 64, 96, 76].map((h, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: 0.9 + i * 0.06, duration: 0.5 }}
                          className="flex-1 rounded-t-sm"
                          style={{ background: i === 5 ? '#C5F36B' : '#d4d1c5' }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-[1.4fr_1fr] gap-3">
                    <div className="h-16 rounded-xl" style={{ background: '#101B17' }} />
                    <div className="h-16 rounded-xl" style={{ background: '#C5F36B' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute -right-3 -bottom-5 rounded-xl px-4 py-3"
            style={{ background: '#C5F36B', color: '#101B17', boxShadow: '0 16px 40px rgba(0,0,0,.25)' }}
          >
            <p className="text-[9px] uppercase tracking-widest opacity-70">Build status</p>
            <p className="font-display font-bold text-sm">Ready to launch</p>
          </motion.div>
        </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-xs uppercase tracking-widest" style={{ color: '#A7B4AA' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} style={{ color: '#C5F36B' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
