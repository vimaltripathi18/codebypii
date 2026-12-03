import { useEffect, useState } from 'react';
import { ArrowRight, BriefcaseBusiness, FileText, IndianRupee, Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '@/lib/data';
import { fetchAdminProjects, getApiErrorMessage } from '@/lib/api';
import { loadManagedServices } from '@/lib/adminContent';
import { PRICING_RATE_FIELDS } from '@/lib/pricing';

export default function AdminDashboard() {
  const [stats, setStats] = useState(() => {
    try {
      return {
        projects: 0,
        services: loadManagedServices().length,
        pricingRules: PRICING_RATE_FIELDS.length,
        error: '',
      };
    } catch (error) {
      return {
        projects: 0,
        services: SERVICES.length,
        pricingRules: PRICING_RATE_FIELDS.length,
        error: error instanceof Error ? error.message : 'Unable to load admin data.',
      };
    }
  });

  useEffect(() => {
    document.title = 'Admin Overview — CodeByPii';
    let active = true;
    fetchAdminProjects()
      .then((projects) => {
        if (active) setStats((current) => ({ ...current, projects: projects.length }));
      })
      .catch((error: unknown) => {
        if (active) setStats((current) => ({
          ...current,
          error: getApiErrorMessage(error, 'Unable to load project data.'),
        }));
      });

    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { title: 'Portfolio projects', value: stats.projects, icon: BriefcaseBusiness, to: '/admin/projects' },
    { title: 'Editable services', value: stats.services, icon: FileText, to: '/admin/content' },
    { title: 'Calculator rate items', value: stats.pricingRules, icon: IndianRupee, to: '/admin/pricing' },
    { title: 'Enquiry inbox', value: 'Protected', icon: Inbox, to: '/admin/enquiries' },
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#C5F36B' }}>Admin panel</p>
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-3">Overview</h1>
      <p className="mb-8" style={{ color: '#A7B4AA' }}>Manage the portfolio, service content, and calculator pricing.</p>

      {stats.error && (
        <p className="p-4 rounded-xl mb-6 text-sm" role="alert" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#fca5a5' }}>
          {stats.error}
        </p>
      )}

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
        {cards.map(({ title, value, icon: Icon, to }) => (
          <Link key={title} to={to} className="p-5 rounded-2xl transition-transform hover:-translate-y-1" style={{ background: '#192720', border: '1px solid #344139' }}>
            <div className="flex items-center justify-between mb-5">
              <span className="text-sm" style={{ color: '#A7B4AA' }}>{title}</span>
              <Icon size={18} style={{ color: '#C5F36B' }} />
            </div>
            <span className="font-display font-bold text-2xl">{value}</span>
          </Link>
        ))}
      </div>

      <h2 className="font-display font-semibold text-xl mb-4">Quick actions</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { title: 'Edit projects', description: 'Add, update, and remove portfolio entries.', to: '/admin/projects' },
          { title: 'Edit service content', description: 'Update service descriptions and deliverables.', to: '/admin/content' },
          { title: 'Set calculator prices', description: 'Configure page, feature and creative deliverable rates.', to: '/admin/pricing' },
        ].map((item) => (
          <Link key={item.to} to={item.to} className="p-5 rounded-2xl" style={{ background: '#192720', border: '1px solid #344139' }}>
            <h3 className="font-display font-semibold mb-2">{item.title}</h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#A7B4AA' }}>{item.description}</p>
            <span className="inline-flex items-center gap-2 text-sm" style={{ color: '#C5F36B' }}>Open <ArrowRight size={15} /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
