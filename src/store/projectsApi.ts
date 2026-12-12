import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Project, ProjectHealth, ProjectsResponse } from '../types/project';

/**
 * Where project data comes from. Defaults to the static file public/projects.json
 * (served at /projects.json — GitHub Pages returned 404 for anything under /data/);
 * set VITE_PROJECTS_API_URL to point at a real backend that serves the same
 * shape at `<base>/projects.json`.
 */
const baseUrl = import.meta.env.VITE_PROJECTS_API_URL ?? '/';

const HEALTH_TIMEOUT_MS = 8000;

/**
 * Browser-side reachability check. Project sites don't send CORS headers, so
 * this uses an opaque `no-cors` request: it resolves if the host answered and
 * rejects on DNS/TLS/connection failure. It cannot see HTTP status codes, so a
 * site returning 500 still reads as online, and a site that sends
 * Cross-Origin-Resource-Policy reads as offline — give those a `healthUrl`.
 */
async function pingUrl(url: string): Promise<ProjectHealth> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS);
  const started = performance.now();
  try {
    await fetch(url, { mode: 'no-cors', cache: 'no-store', signal: controller.signal });
    return { state: 'online', latencyMs: Math.round(performance.now() - started), checkedAt: Date.now() };
  } catch {
    return {
      state: 'offline',
      reason: controller.signal.aborted ? 'timeout' : 'unreachable',
      checkedAt: Date.now(),
    };
  } finally {
    clearTimeout(timer);
  }
}

export const projectsApi = createApi({
  reducerPath: 'projectsApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getProjects: builder.query<Project[], void>({
      query: () => 'projects.json',
      transformResponse: (res: ProjectsResponse) =>
        res.projects
          .map((p, i) => ({ ...p, order: p.order ?? i + 1 }))
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    }),
    getProjectHealth: builder.query<ProjectHealth, string>({
      queryFn: async (url) => ({ data: await pingUrl(url) }),
      // Re-check at most every 5 minutes while nobody is looking at it.
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetProjectsQuery, useGetProjectHealthQuery } = projectsApi;

/** Single project from the cached list — no extra request. */
export const useProject = (id: string | undefined) =>
  useGetProjectsQuery(undefined, {
    selectFromResult: ({ data, isLoading, isError, refetch }) => ({
      project: data?.find((p) => p.id === id),
      isLoading,
      isError,
      refetch,
    }),
  });
