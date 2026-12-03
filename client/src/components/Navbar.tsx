import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/price-calculator' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        document.body.style.overflow = '';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(16, 27, 23, 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(52, 65, 57, 0.6)' : '1px solid transparent',
        }}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between h-16 md:h-18" aria-label="Main navigation">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="CodeByPii — Home"
            >
              <img
                src="/logo2.png"
                alt=""
                className="w-8 h-8 object-contain"
                aria-hidden="true"
              />
              <span
                className="font-display font-semibold text-lg tracking-tight"
                style={{ color: '#F4F2EA' }}
              >
                Code<span style={{ color: '#C5F36B' }}>By</span>Pii
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-200 relative group ${
                      isActive ? 'text-lime-400' : ''
                    }`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? '#C5F36B' : '#A7B4AA',
                  })}
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      <span
                        className="absolute -bottom-0.5 left-0 h-px transition-all duration-200"
                        style={{
                          width: isActive ? '100%' : '0%',
                          background: '#C5F36B',
                        }}
                      />
                    </>
                  )}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] font-display"
                style={{
                  background: '#C5F36B',
                  color: '#101B17',
                }}
              >
                Start a Project
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg transition-colors duration-200"
              style={{
                background: menuOpen ? '#192720' : 'transparent',
                color: '#F4F2EA',
              }}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(16, 27, 23, 0.6)', backdropFilter: 'blur(4px)' }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              ref={menuRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%', transition: { duration: 0.18, ease: 'easeInOut' } }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] z-50 flex flex-col"
              style={{
                background: '#101B17',
                borderLeft: '1px solid #344139',
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              onKeyDown={(event) => {
                if (event.key === 'Escape') setMenuOpen(false);
              }}
            >
              {/* Mobile menu header */}
              <div
                className="flex items-center justify-between px-6 h-16"
                style={{ borderBottom: '1px solid #344139' }}
              >
                <span className="flex items-center gap-2.5">
                  <img
                    src="/logo2.png"
                    alt=""
                    className="w-8 h-8 object-contain"
                    aria-hidden="true"
                  />
                  <span className="font-display font-semibold text-lg" style={{ color: '#F4F2EA' }}>
                    Code<span style={{ color: '#C5F36B' }}>By</span>Pii
                  </span>
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center w-9 h-9 rounded-lg"
                  style={{ background: '#192720', color: '#F4F2EA' }}
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Mobile nav links */}
              <nav className="flex-1 flex flex-col px-6 pt-6 gap-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <NavLink
                      to={link.to}
                      className="flex items-center justify-between w-full py-4 text-lg font-medium transition-colors duration-150"
                      style={({ isActive }) => ({
                        color: isActive ? '#C5F36B' : '#F4F2EA',
                        borderBottom: '1px solid #344139',
                      })}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                      <span style={{ color: '#344139' }}>→</span>
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="p-6" style={{ borderTop: '1px solid #344139' }}>
                <Link
                  to="/contact"
                  className="flex items-center justify-center w-full py-4 rounded-xl font-semibold text-base font-display transition-all duration-200 active:scale-[0.98]"
                  style={{ background: '#C5F36B', color: '#101B17' }}
                  onClick={() => setMenuOpen(false)}
                >
                  Start a Project
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
