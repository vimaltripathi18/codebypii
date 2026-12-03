import { FormEvent, useEffect, useState } from 'react';
import { Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import {
  createProject,
  deleteProject as removeProject,
  fetchAdminProjects,
  getApiErrorMessage,
  updateProject,
} from '@/lib/api';
import { PROJECTS } from '@/lib/data';
import type { Project } from '@/lib/types';

type ProjectDraft = Omit<Project, 'technologies' | 'images' | 'featured' | 'order'> & {
  technologies: string;
  featured: boolean;
  order: string;
};

const blankDraft = (): ProjectDraft => ({
  slug: '',
  name: '',
  category: '',
  shortDescription: '',
  description: '',
  challenge: '',
  solution: '',
  technologies: '',
  projectUrl: '',
  disciplines: ['Design', 'Development'],
  image: '',
  featured: false,
  order: '0',
});

function toDraft(project: Project): ProjectDraft {
  return {
    ...project,
    technologies: project.technologies.join(', '),
    projectUrl: project.projectUrl ?? '',
    featured: project.featured,
    order: String(project.order),
  };
}

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [draft, setDraft] = useState<ProjectDraft>(blankDraft);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    document.title = 'Admin Projects — CodeByPii';
    let active = true;
    fetchAdminProjects()
      .then((loadedProjects) => {
        if (active) setProjects(loadedProjects);
      })
      .catch((loadError: unknown) => {
        if (active) setError(getApiErrorMessage(loadError, 'Unable to load projects from the server.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const updateDraft = <K extends keyof ProjectDraft>(key: K, value: ProjectDraft[K]) => {
    setSaved(false);
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const startEditing = (project: Project) => {
    setEditingSlug(project.slug);
    setDraft(toDraft(project));
    setSaved(false);
    setError('');
  };

  const cancelEditing = () => {
    setEditingSlug(null);
    setDraft(blankDraft());
    setError('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setSaved(false);
    const slug = draft.slug.trim() || draft.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const order = Number(draft.order);
    const technologies = draft.technologies.split(',').map((item) => item.trim()).filter(Boolean);

    if (!slug || !draft.name.trim() || !draft.category.trim() || !draft.shortDescription.trim() || !draft.description.trim() || !draft.challenge.trim() || !draft.solution.trim() || !draft.image.trim()) {
      setError('Complete the project name, category, image, summary, overview, challenge, and solution.');
      return;
    }
    if (!Number.isFinite(order)) {
      setError('Project order must be a valid number.');
      return;
    }
    if (projects.some((project) => project.slug === slug && project.slug !== editingSlug)) {
      setError('A project with this URL slug already exists.');
      return;
    }

    const nextProject: Project = {
      slug,
      name: draft.name.trim(),
      category: draft.category.trim(),
      shortDescription: draft.shortDescription.trim(),
      description: draft.description.trim(),
      challenge: draft.challenge.trim(),
      solution: draft.solution.trim(),
      technologies,
      disciplines: draft.disciplines,
      showcaseDisciplines: draft.featured ? draft.disciplines : [],
      image: draft.image.trim(),
      images: [draft.image.trim()],
      projectUrl: draft.projectUrl?.trim() || undefined,
      featured: draft.featured,
      order,
    };
    setSaving(true);
    try {
      const savedProject = editingSlug
        ? await updateProject(editingSlug, nextProject)
        : await createProject(nextProject);
      setProjects((current) => {
        const remaining = editingSlug
          ? current.filter((project) => project.slug !== editingSlug)
          : current;
        return [...remaining, savedProject].sort((a, b) => a.order - b.order);
      });
      setSaved(true);
      setEditingSlug(null);
      setDraft(blankDraft());
    } catch (saveError: unknown) {
      setError(getApiErrorMessage(saveError, 'Could not save the project.'));
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (slug: string) => {
    if (!window.confirm('Delete this project from the portfolio?')) return;
    try {
      await removeProject(slug);
      setProjects((current) => current.filter((project) => project.slug !== slug));
      setSaved(false);
      if (editingSlug === slug) cancelEditing();
    } catch (deleteError: unknown) {
      setError(getApiErrorMessage(deleteError, 'Could not delete the project.'));
    }
  };

  const importStarterProjects = async () => {
    setImporting(true);
    setError('');
    try {
      const currentProjects = await fetchAdminProjects();
      const existingSlugs = new Set(currentProjects.map((project) => project.slug));
      for (const project of PROJECTS) {
        if (!existingSlugs.has(project.slug)) await createProject(project);
      }
      setProjects(await fetchAdminProjects());
      setSaved(true);
    } catch (importError: unknown) {
      setProjects(await fetchAdminProjects().catch(() => projects));
      setError(getApiErrorMessage(importError, 'Could not import the starter portfolio.'));
    } finally {
      setImporting(false);
    }
  };

  const fieldClass = 'w-full rounded-lg px-4 py-3 text-sm outline-none';
  const fieldStyle = { background: '#101B17', color: '#F4F2EA', border: '1px solid #344139' };

  return (
    <div>
      <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: '#C5F36B' }}>Admin panel</p>
      <h1 className="font-display font-bold text-3xl md:text-4xl mb-3">Projects</h1>
      <p className="mb-8" style={{ color: '#A7B4AA' }}>Create and update portfolio entries stored in the backend.</p>

      <form onSubmit={handleSubmit} className="p-5 md:p-6 rounded-2xl mb-8 space-y-4" style={{ background: '#192720', border: '1px solid #344139' }}>
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display font-semibold text-xl">{editingSlug ? 'Edit project' : 'Add project'}</h2>
          {editingSlug && (
            <button type="button" onClick={cancelEditing} className="inline-flex items-center gap-1 text-sm" style={{ color: '#A7B4AA' }}>
              <X size={15} /> Cancel
            </button>
          )}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <label className="block text-sm">Project name
            <input value={draft.name} onChange={(event) => updateDraft('name', event.target.value)} className={`${fieldClass} mt-2`} style={fieldStyle} />
          </label>
          <label className="block text-sm">URL slug (optional)
            <input value={draft.slug} onChange={(event) => updateDraft('slug', event.target.value)} placeholder="generated-from-name" className={`${fieldClass} mt-2`} style={fieldStyle} />
          </label>
          <label className="block text-sm">Category
            <input value={draft.category} onChange={(event) => updateDraft('category', event.target.value)} placeholder="Website / SaaS Project" className={`${fieldClass} mt-2`} style={fieldStyle} />
          </label>
          <label className="block text-sm">Main image URL or public path
            <input value={draft.image} onChange={(event) => updateDraft('image', event.target.value)} placeholder="/images/projects/example.png" className={`${fieldClass} mt-2`} style={fieldStyle} />
          </label>
          <label className="block text-sm">Live project URL (optional)
            <input value={draft.projectUrl ?? ''} onChange={(event) => updateDraft('projectUrl', event.target.value)} placeholder="https://example.com" className={`${fieldClass} mt-2`} style={fieldStyle} />
          </label>
          <label className="block text-sm md:col-span-2">Short description
            <textarea value={draft.shortDescription} onChange={(event) => updateDraft('shortDescription', event.target.value)} rows={2} className={`${fieldClass} mt-2 resize-y`} style={fieldStyle} />
          </label>
          <label className="block text-sm md:col-span-2">Overview
            <textarea value={draft.description} onChange={(event) => updateDraft('description', event.target.value)} rows={3} className={`${fieldClass} mt-2 resize-y`} style={fieldStyle} />
          </label>
          <label className="block text-sm">Challenge
            <textarea value={draft.challenge} onChange={(event) => updateDraft('challenge', event.target.value)} rows={3} className={`${fieldClass} mt-2 resize-y`} style={fieldStyle} />
          </label>
          <label className="block text-sm">Solution
            <textarea value={draft.solution} onChange={(event) => updateDraft('solution', event.target.value)} rows={3} className={`${fieldClass} mt-2 resize-y`} style={fieldStyle} />
          </label>
          <label className="block text-sm">Technologies (comma separated)
            <input value={draft.technologies} onChange={(event) => updateDraft('technologies', event.target.value)} className={`${fieldClass} mt-2`} style={fieldStyle} />
          </label>
          <label className="block text-sm">Display order
            <input type="number" value={draft.order} onChange={(event) => updateDraft('order', event.target.value)} className={`${fieldClass} mt-2`} style={fieldStyle} />
          </label>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={draft.featured} onChange={(event) => updateDraft('featured', event.target.checked)} />
          Feature on homepage
        </label>
        {error && <p className="text-sm" role="alert" style={{ color: '#fca5a5' }}>{error}</p>}
        {saved && <p className="text-sm" role="status" style={{ color: '#C5F36B' }}>Changes saved to the backend.</p>}
        <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm disabled:opacity-60" style={{ background: '#C5F36B', color: '#101B17' }}>
          {editingSlug ? <Save size={16} /> : <Plus size={16} />}
          {saving ? 'Saving...' : editingSlug ? 'Save changes' : 'Add project'}
        </button>
      </form>

      <div className="space-y-3">
        {loading && <p className="p-6 rounded-xl text-sm" role="status" style={{ background: '#192720', color: '#A7B4AA' }}>Loading projects...</p>}
        {projects.map((project) => (
          <article key={project.slug} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl" style={{ background: '#192720', border: '1px solid #344139' }}>
            <div className="min-w-0">
              <h3 className="font-display font-semibold">{project.name}</h3>
              <p className="text-sm mt-1 truncate" style={{ color: '#A7B4AA' }}>{project.category} · /work/{project.slug}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => startEditing(project)} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm" style={{ background: '#101B17', color: '#F4F2EA' }}>
                <Pencil size={14} /> Edit
              </button>
              <button type="button" onClick={() => deleteProject(project.slug)} aria-label={`Delete ${project.name}`} className="inline-flex items-center justify-center w-9 h-9 rounded-lg" style={{ background: '#101B17', color: '#fca5a5' }}>
                <Trash2 size={15} />
              </button>
            </div>
          </article>
        ))}
        {projects.length === 0 && !loading && !error && (
          <div className="p-6 rounded-xl" style={{ background: '#192720', color: '#A7B4AA' }}>
            <p className="text-sm mb-4">The backend has no projects yet. Import the existing portfolio to make it editable here.</p>
            <button type="button" disabled={importing} onClick={importStarterProjects} className="px-5 py-3 rounded-full font-semibold text-sm disabled:opacity-60" style={{ background: '#C5F36B', color: '#101B17' }}>
              {importing ? 'Importing...' : 'Import starter portfolio'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
