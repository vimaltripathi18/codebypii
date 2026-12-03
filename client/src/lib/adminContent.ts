import { PROJECTS, SERVICES } from './data';
import type { Project, Service } from './types';

const PROJECTS_STORAGE_KEY = 'codebypii-admin-projects-v1';
const SERVICES_STORAGE_KEY = 'codebypii-admin-services-v1';

function isProject(value: unknown): value is Project {
  if (!value || typeof value !== 'object') return false;
  const project = value as Record<string, unknown>;
  return (
    typeof project.slug === 'string' &&
    typeof project.name === 'string' &&
    typeof project.category === 'string' &&
    typeof project.shortDescription === 'string' &&
    typeof project.description === 'string' &&
    typeof project.challenge === 'string' &&
    typeof project.solution === 'string' &&
    Array.isArray(project.technologies) &&
    project.technologies.every((technology) => typeof technology === 'string') &&
    typeof project.image === 'string' &&
    Array.isArray(project.images) &&
    project.images.every((image) => typeof image === 'string') &&
    typeof project.featured === 'boolean' &&
    typeof project.order === 'number'
  );
}

function isService(value: unknown): value is Service {
  if (!value || typeof value !== 'object') return false;
  const service = value as Record<string, unknown>;
  return (
    typeof service.id === 'string' &&
    typeof service.title === 'string' &&
    typeof service.description === 'string' &&
    Array.isArray(service.deliverables) &&
    service.deliverables.every((deliverable) => typeof deliverable === 'string') &&
    typeof service.icon === 'string'
  );
}

export function loadManagedProjects(): Project[] {
  const saved = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
  if (!saved) return PROJECTS;

  let projects: unknown;
  try {
    projects = JSON.parse(saved);
  } catch {
    throw new Error('Saved portfolio data is invalid. Review and save the projects again in admin.');
  }
  if (!Array.isArray(projects) || !projects.every(isProject)) {
    throw new Error('Saved portfolio data is invalid. Review and save the projects again in admin.');
  }
  return projects;
}

export function saveManagedProjects(projects: Project[]): void {
  window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
}

export function loadManagedServices(): Service[] {
  const saved = window.localStorage.getItem(SERVICES_STORAGE_KEY);
  if (!saved) return SERVICES;

  let services: unknown;
  try {
    services = JSON.parse(saved);
  } catch {
    throw new Error('Saved service content is invalid. Review and save the content again in admin.');
  }
  if (
    !Array.isArray(services) ||
    !services.every(isService) ||
    services.length !== SERVICES.length ||
    !SERVICES.every((service) => services.some((entry: Service) => entry.id === service.id))
  ) {
    throw new Error('Saved service content is invalid. Review and save the content again in admin.');
  }
  return services;
}

export function saveManagedServices(services: Service[]): void {
  window.localStorage.setItem(SERVICES_STORAGE_KEY, JSON.stringify(services));
}
