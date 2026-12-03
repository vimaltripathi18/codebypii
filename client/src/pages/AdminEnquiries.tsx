import { useEffect, useState } from 'react';
import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import { fetchEnquiries, getApiErrorMessage, updateEnquiryStatus } from '@/lib/api';
import type { Enquiry } from '@/lib/types';

const STATUSES: Enquiry['status'][] = ['new', 'contacted', 'in-progress', 'closed'];

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    document.title = 'Admin Enquiries — CodeByPii';
    let active = true;
    fetchEnquiries()
      .then((items) => {
        if (active) setEnquiries(items);
      })
      .catch((loadError: unknown) => {
        if (active) setError(getApiErrorMessage(loadError, 'Unable to load enquiries.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const changeStatus = async (id: string, status: Enquiry['status']) => {
    setError('');
    setUpdatingId(id);
    try {
      const updated = await updateEnquiryStatus(id, status);
      setEnquiries((current) => current.map((item) => item._id === id ? updated : item));
    } catch (updateError: unknown) {
      setError(getApiErrorMessage(updateError, 'Unable to update enquiry status.'));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#C5F36B' }}>Admin panel</p>
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-3">Enquiries</h1>
      <p className="mb-8" style={{ color: '#A7B4AA' }}>Private project enquiries submitted through the contact form.</p>

      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl mb-6 text-sm" role="alert" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#fca5a5' }}>
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          {error}
        </div>
      )}

      {loading && (
        <p className="flex items-center gap-2 p-6 rounded-xl text-sm" role="status" style={{ background: '#192720', color: '#A7B4AA' }}>
          <Loader2 size={16} className="animate-spin" /> Loading enquiries...
        </p>
      )}

      {!loading && enquiries.length === 0 && !error && (
        <section className="max-w-3xl p-6 md:p-8 rounded-2xl" style={{ background: '#192720', border: '1px solid #344139' }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: '#101B17', color: '#C5F36B' }}>
            <Inbox size={22} />
          </div>
          <h2 className="font-display font-semibold text-xl mb-2">No enquiries yet</h2>
          <p className="text-sm leading-relaxed" style={{ color: '#A7B4AA' }}>New submissions from the contact form will appear here.</p>
        </section>
      )}

      <div className="space-y-4">
        {enquiries.map((enquiry) => (
          <article key={enquiry._id} className="p-5 md:p-6 rounded-2xl" style={{ background: '#192720', border: '1px solid #344139' }}>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
              <div>
                <h2 className="font-display font-semibold text-lg">{enquiry.name}</h2>
                <p className="text-sm mt-1" style={{ color: '#A7B4AA' }}>{new Date(enquiry.createdAt).toLocaleString()}</p>
              </div>
              <label className="text-sm">
                Status
                <select
                  value={enquiry.status}
                  disabled={updatingId === enquiry._id}
                  onChange={(event) => changeStatus(enquiry._id, event.target.value as Enquiry['status'])}
                  className="block mt-1 rounded-lg px-3 py-2 text-sm disabled:opacity-60"
                  style={{ background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' }}
                >
                  {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm mb-5">
              <p><span style={{ color: '#A7B4AA' }}>Email: </span><a href={`mailto:${enquiry.email}`} style={{ color: '#C5F36B' }}>{enquiry.email}</a></p>
              {enquiry.phone && <p><span style={{ color: '#A7B4AA' }}>Phone: </span><a href={`tel:${enquiry.phone}`} style={{ color: '#C5F36B' }}>{enquiry.phone}</a></p>}
              {enquiry.company && <p><span style={{ color: '#A7B4AA' }}>Company: </span>{enquiry.company}</p>}
              <p><span style={{ color: '#A7B4AA' }}>Project: </span>{enquiry.projectType}</p>
              <p><span style={{ color: '#A7B4AA' }}>Budget: </span>{enquiry.budget}</p>
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words" style={{ color: '#D5E4D9' }}>{enquiry.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
