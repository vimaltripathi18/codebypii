import { useEffect, useState } from 'react';
import { fetchProjects, getApiErrorMessage } from '@/lib/api';
import { PROJECTS } from '@/lib/data';
import type { Project } from '@/lib/types';

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(PROJECTS);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    fetchProjects()
      .then((apiProjects) => {
        if (active && apiProjects.length > 0) setProjects(apiProjects);
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(getApiErrorMessage(requestError, 'Could not load projects from the server.'));
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { projects, isLoading, error };
}
