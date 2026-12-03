import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const FOOTER_LINKS = {
  navigation: [
    { label: 'Work', to: '/work' },
    { label: 'Services', to: '/services' },
    { label: 'Price Calculator', to: '/price-calculator' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  services: [
    { label: 'Website Development', to: '/services' },
    { label: 'UI/UX Design', to: '/services' },
    { label: 'Web Applications', to: '/services' },
    { label: 'E-commerce', to: '/services' },
    { label: 'Digital Products', to: '/services' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: '#0a1310', borderTop: '1px solid #344139' }}
    >
      {/* Top section */}
      <div className="container-custom pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <img
                src="/logo2.png"
                alt=""
                className="w-7 h-7 object-contain"
                aria-hidden="true"
              />
              <span className="font-display font-semibold text-xl" style={{ color: '#F4F2EA' }}>
                Code<span style={{ color: '#C5F36B' }}>By</span>Pii
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: '#A7B4AA' }}>
              A team of 8 bringing design and development together to build websites, software, and digital products that make a real difference.
            </p>
            <a
              href="https://www.instagram.com/codebypii?gwpx=ZmZ6ejBtYjlpMHlk&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit CodeByPii on Instagram"
              className="inline-flex items-center gap-2 text-xs transition-colors duration-150 hover:text-lime-400"
              style={{ color: '#A7B4AA' }}
            >
              Instagram
              <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#A7B4AA' }}>
              Navigation
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.navigation.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors duration-150 hover:text-lime-400 inline-flex items-center gap-1 group"
                    style={{ color: '#A7B4AA' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C5F36B'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#A7B4AA'; }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#A7B4AA' }}>
              Services
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors duration-150 inline-flex items-center gap-1"
                    style={{ color: '#A7B4AA' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C5F36B'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#A7B4AA'; }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ borderTop: '1px solid #344139' }}
      >
        <p className="text-xs" style={{ color: '#A7B4AA' }}>
          © {year} CodeByPii. All rights reserved.
        </p>
        <a
          href="mailto:hello@codebypii.com"
          className="text-xs flex items-center gap-1.5 transition-colors duration-150"
          style={{ color: '#A7B4AA' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#C5F36B'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#A7B4AA'; }}
        >
          hello@codebypii.com
          <ArrowUpRight size={12} />
        </a>
      </div>
    </footer>
  );
}
