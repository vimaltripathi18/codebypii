import axios from 'axios';
import type { ApiResponse, Enquiry, EnquiryFormData, Project } from './types';

const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '');
const api = axios.create({
  baseURL: configuredApiUrl ? `${configuredApiUrl}/api` : '/api',
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function submitEnquiry(data: EnquiryFormData): Promise<ApiResponse> {
  const response = await api.post<ApiResponse>('/enquiries', data);
  return response.data;
}

export async function fetchProjects(params?: { category?: string; featured?: boolean }): Promise<Project[]> {
  const response = await api.get<ApiResponse<Project[]>>('/projects', { params });
  return response.data.data || [];
}

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const response = await api.get<ApiResponse<Project>>(`/projects/${slug}`);
    return response.data.data || null;
  } catch {
    return null;
  }
}

export async function loginAdmin(credentials: { username: string; password: string }): Promise<void> {
  await api.post('/admin/login', credentials);
}

export async function verifyAdminSession(): Promise<void> {
  await api.get('/admin/me');
}

export async function logoutAdmin(): Promise<void> {
  await api.post('/admin/logout');
}

export async function fetchAdminProjects(): Promise<Project[]> {
  const response = await api.get<ApiResponse<Project[]>>('/projects');
  return response.data.data || [];
}

export async function createProject(project: Project): Promise<Project> {
  const response = await api.post<ApiResponse<Project>>('/projects', project);
  if (!response.data.data) throw new Error('The server did not return the saved project.');
  return response.data.data;
}

export async function updateProject(slug: string, project: Project): Promise<Project> {
  const response = await api.put<ApiResponse<Project>>(`/projects/${encodeURIComponent(slug)}`, project);
  if (!response.data.data) throw new Error('The server did not return the updated project.');
  return response.data.data;
}

export async function deleteProject(slug: string): Promise<void> {
  await api.delete(`/projects/${encodeURIComponent(slug)}`);
}

export async function fetchEnquiries(): Promise<Enquiry[]> {
  const response = await api.get<ApiResponse<Enquiry[]>>('/admin/enquiries');
  return response.data.data || [];
}

export async function updateEnquiryStatus(id: string, status: Enquiry['status']): Promise<Enquiry> {
  const response = await api.patch<ApiResponse<Enquiry>>(`/admin/enquiries/${encodeURIComponent(id)}/status`, { status });
  if (!response.data.data) throw new Error('The server did not return the updated enquiry.');
  return response.data.data;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiResponse>(error)) {
    const response = error.response?.data;
    if (response?.errors?.length) {
      return response.errors.map(({ field, message }) => `${field}: ${message}`).join(' ');
    }
    return response?.message || fallback;
  }
  return error instanceof Error ? error.message : fallback;
}

export default api;
