import { FormEvent, useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { SERVICES } from '@/lib/data';
import { loadManagedServices, saveManagedServices } from '@/lib/adminContent';
import type { Service } from '@/lib/types';

function getInitialServices() {
  try {
    return { services: loadManagedServices(), error: '' };
  } catch (error) {
    return {
      services: SERVICES,
      error: error instanceof Error ? error.message : 'Unable to load saved service content.',
    };
  }
}

export default function AdminContent() {
  const [initial] = useState(getInitialServices);
  const [services, setServices] = useState<Service[]>(initial.services);
  const [error, setError] = useState(initial.error);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    document.title = 'Admin Site Content — CodeByPii';
  }, []);

  const updateService = (id: string, updates: Partial<Service>) => {
    setSaved(false);
    setServices((current) =>
      current.map((service) => service.id === id ? { ...service, ...updates } : service),
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSaved(false);
    if (services.some((service) => !service.title.trim() || !service.description.trim())) {
      setError('Every service needs a title and description.');
      return;
    }

    try {
      saveManagedServices(services);
      setSaved(true);
    } catch {
      setError('Could not save service content in this browser.');
    }
  };

  return (
    <div>
      <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#C5F36B' }}>Admin panel</p>
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-3">Site content</h1>
      <p className="mb-8" style={{ color: '#A7B4AA' }}>
        Edit service titles, descriptions, and deliverables shown on the homepage and Services page.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {services.map((service) => (
          <section key={service.id} className="p-5 md:p-6 rounded-2xl space-y-4" style={{ background: '#192720', border: '1px solid #344139' }}>
            <label className="block">
              <span className="block text-sm font-medium mb-2">Service title</span>
              <input
                value={service.title}
                onChange={(event) => updateService(service.id, { title: event.target.value })}
                className="w-full rounded-lg px-4 py-3 text-sm outline-none"
                style={{ background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' }}
              />
            </label>
            <label className="block">
              <span className="block text-sm font-medium mb-2">Description</span>
              <textarea
                value={service.description}
                onChange={(event) => updateService(service.id, { description: event.target.value })}
                rows={3}
                className="w-full rounded-lg px-4 py-3 text-sm leading-relaxed outline-none resize-y"
                style={{ background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' }}
              />
            </label>
            <label className="block">
              <span className="block text-sm font-medium mb-2">Deliverables (one per line)</span>
              <textarea
                value={service.deliverables.join('\n')}
                onChange={(event) => updateService(service.id, {
                  deliverables: event.target.value.split('\n').map((item) => item.trim()).filter(Boolean),
                })}
                rows={4}
                className="w-full rounded-lg px-4 py-3 text-sm leading-relaxed outline-none resize-y"
                style={{ background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' }}
              />
            </label>
          </section>
        ))}

        {error && <p className="text-sm" role="alert" style={{ color: '#fca5a5' }}>{error}</p>}
        {saved && <p className="text-sm" role="status" style={{ color: '#C5F36B' }}>Service content saved in this browser.</p>}
        <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm" style={{ background: '#C5F36B', color: '#101B17' }}>
          <Save size={16} /> Save site content
        </button>
      </form>
    </div>
  );
}
