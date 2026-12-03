import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Check, MessageCircle, AlertCircle, Loader2 } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Reveal } from '@/components/Reveal';
import { getApiErrorMessage, submitEnquiry } from '@/lib/api';
import { PROJECT_TYPES, BUDGET_RANGES } from '@/lib/data';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name').max(100),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  company: z.string().max(100).optional(),
  projectType: z.string().min(1, 'Please select a project type'),
  budget: z.string().min(1, 'Please select a budget range'),
  description: z
    .string()
    .min(20, 'Please describe your project in at least 20 characters')
    .max(2000, 'Description is too long (max 2000 characters)'),
});

type FormData = z.infer<typeof schema>;

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    document.title = 'Contact — CodeByPii';
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const descriptionLength = watch('description')?.length ?? 0;

  const onSubmit = async (data: FormData) => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const result = await submitEnquiry(data);
      if (result.success) {
        setStatus('success');
        reset();
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong. Please try again.');
      }
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(getApiErrorMessage(err, 'Failed to submit. Please try again or email us directly.'));
    }
  };

  const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  const whatsappUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20project.`
    : null;

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-16" style={{ background: '#101B17' }}>
        <div className="container-custom max-w-4xl">
          <Reveal>
            <span className="text-xs uppercase tracking-widest font-semibold mb-4 block" style={{ color: '#C5F36B' }}>
              Get in touch
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-display font-bold leading-tight mb-5" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#F4F2EA' }}>
              Have an idea<br />worth building?
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-lg leading-relaxed" style={{ color: '#A7B4AA' }}>
              Tell us what you're working on. Let's turn it into something real.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-32" style={{ background: '#101B17' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Form */}
            <div className="lg:col-span-2">
              <Reveal>
                <div
                  className="p-8 md:p-10 rounded-2xl"
                  style={{ background: '#192720', border: '1px solid #344139' }}
                >
                  {status === 'success' ? (
                    <SuccessState />
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} noValidate>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                        {/* Name */}
                        <FormField label="Name" required error={errors.name?.message}>
                          <input
                            {...register('name')}
                            type="text"
                            placeholder="Your full name"
                            autoComplete="name"
                            className="form-input"
                          />
                        </FormField>

                        {/* Email */}
                        <FormField label="Email" required error={errors.email?.message}>
                          <input
                            {...register('email')}
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            className="form-input"
                          />
                        </FormField>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                        {/* Company */}
                        <FormField label="Company / Business name" error={errors.company?.message}>
                          <input
                            {...register('company')}
                            type="text"
                            placeholder="Optional"
                            autoComplete="organization"
                            className="form-input"
                          />
                        </FormField>

                        {/* Phone */}
                        <FormField label="Phone number" error={errors.phone?.message}>
                          <input
                            {...register('phone')}
                            type="tel"
                            placeholder="+91 98765 43210"
                            autoComplete="tel"
                            className="form-input"
                          />
                        </FormField>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                        {/* Project Type */}
                        <FormField label="Project type" required error={errors.projectType?.message}>
                          <select {...register('projectType')} className="form-input" defaultValue="">
                            <option value="" disabled>Select type</option>
                            {PROJECT_TYPES.map((t) => (
                              <option key={t} value={t}>{t}</option>
                            ))}
                          </select>
                        </FormField>

                        {/* Budget */}
                        <FormField label="Approximate budget" required error={errors.budget?.message}>
                          <select {...register('budget')} className="form-input" defaultValue="">
                            <option value="" disabled>Select range</option>
                            {BUDGET_RANGES.map((b) => (
                              <option key={b} value={b}>{b}</option>
                            ))}
                          </select>
                        </FormField>
                      </div>

                      {/* Description */}
                      <FormField
                        label="Tell us about your project"
                        required
                        error={errors.description?.message}
                        className="mb-7"
                        hint={`${descriptionLength}/2000`}
                      >
                        <textarea
                          {...register('description')}
                          rows={6}
                          placeholder="Describe your project, goals, timeline, and any other relevant details..."
                          className="form-input resize-none"
                        />
                      </FormField>

                      {/* Error message */}
                      {status === 'error' && (
                        <div
                          className="flex items-start gap-3 p-4 rounded-xl mb-6"
                          style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)' }}
                          role="alert"
                        >
                          <AlertCircle size={18} className="shrink-0 mt-0.5" style={{ color: '#ef4444' }} />
                          <p className="text-sm" style={{ color: '#fca5a5' }}>
                            {errorMessage || 'Failed to submit. Please try again.'}
                          </p>
                        </div>
                      )}

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-semibold font-display text-base transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98]"
                        style={{ background: '#C5F36B', color: '#101B17' }}
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          'Send Enquiry'
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            {/* Contact info sidebar */}
            <Reveal delay={0.15}>
              <div className="space-y-5">
                <div
                  className="p-6 rounded-2xl"
                  style={{ background: '#192720', border: '1px solid #344139' }}
                >
                  <h3 className="font-display font-semibold text-base mb-3" style={{ color: '#F4F2EA' }}>
                    Email us directly
                  </h3>
                  <a
                    href="mailto:hello@codebypii.com"
                    className="text-sm transition-colors duration-200"
                    style={{ color: '#C5F36B' }}
                  >
                    hello@codebypii.com
                  </a>
                </div>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-6 rounded-2xl transition-all duration-200 hover:scale-[1.02]"
                    style={{ background: '#192720', border: '1px solid #344139' }}
                  >
                    <MessageCircle size={20} style={{ color: '#25D366' }} />
                    <div>
                      <div className="font-display font-semibold text-sm" style={{ color: '#F4F2EA' }}>WhatsApp</div>
                      <div className="text-xs mt-0.5" style={{ color: '#A7B4AA' }}>Quick messages & questions</div>
                    </div>
                  </a>
                )}

                <div
                  className="p-6 rounded-2xl"
                  style={{ background: '#192720', border: '1px solid #344139' }}
                >
                  <h3 className="font-display font-semibold text-base mb-3" style={{ color: '#F4F2EA' }}>
                    Response time
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#A7B4AA' }}>
                    We respond to all enquiries within 1–2 business days.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Global styles for form inputs */}
      <style>{`
        .form-input {
          display: block;
          width: 100%;
          padding: 12px 16px;
          border-radius: 10px;
          font-size: 15px;
          font-family: 'Inter', sans-serif;
          background: #101B17;
          color: #F4F2EA;
          border: 1.5px solid #344139;
          outline: none;
          transition: border-color 0.2s;
        }
        .form-input::placeholder {
          color: #A7B4AA;
          opacity: 0.6;
        }
        .form-input:focus {
          border-color: #C5F36B;
        }
        .form-input option {
          background: #192720;
          color: #F4F2EA;
        }
      `}</style>
    </PageTransition>
  );
}

function FormField({
  label,
  required,
  error,
  hint,
  children,
  className = '',
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium" style={{ color: '#F4F2EA' }}>
          {label}
          {required && <span className="ml-0.5" style={{ color: '#C5F36B' }}>*</span>}
        </label>
        {hint && <span className="text-xs" style={{ color: '#A7B4AA' }}>{hint}</span>}
      </div>
      {children}
      {error && (
        <p className="text-xs mt-1.5 flex items-center gap-1" style={{ color: '#f87171' }} role="alert">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

function SuccessState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
        style={{ background: '#C5F36B' }}
      >
        <Check size={28} style={{ color: '#101B17' }} strokeWidth={3} />
      </div>
      <h3 className="font-display font-bold text-2xl mb-3" style={{ color: '#F4F2EA' }}>
        Enquiry sent!
      </h3>
      <p className="text-base leading-relaxed max-w-sm" style={{ color: '#A7B4AA' }}>
        Thanks for reaching out. We'll review your project and get back to you within 1–2 business days.
      </p>
    </motion.div>
  );
}
