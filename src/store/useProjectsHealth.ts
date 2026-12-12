import { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { Project, ProjectHealth } from '../types/project';
import type { AppDispatch, RootState } from './index';
import { projectsApi } from './projectsApi';

export const healthUrlOf = (p: Project) => p.healthUrl ?? p.url;

export type ProjectHealthRow = {
  project: Project;
  health: ProjectHealth | undefined;
  isChecking: boolean;
};

/**
 * Health for a whole list of projects at once. Shares the per-URL cache with
 * `useGetProjectHealthQuery`, so cards and the status board never double-ping.
 */
export function useProjectsHealth(projects: Project[] | undefined) {
  const dispatch = useDispatch<AppDispatch>();
  const urls = useMemo(() => (projects ?? []).map(healthUrlOf), [projects]);

  // Subscribe to every URL for as long as this component is mounted.
  useEffect(() => {
    const subs = urls.map((u) => dispatch(projectsApi.endpoints.getProjectHealth.initiate(u)));
    return () => subs.forEach((s) => s.unsubscribe());
  }, [dispatch, urls]);

  const entries = useSelector((state: RootState) =>
    urls.map((u) => projectsApi.endpoints.getProjectHealth.select(u)(state)),
  );

  const rows: ProjectHealthRow[] = (projects ?? []).map((project, i) => ({
    project,
    health: entries[i]?.data,
    isChecking: !entries[i] || entries[i].isLoading || entries[i].isFetching,
  }));

  const checked = rows.filter((r) => !r.isChecking && r.health);
  const online = checked.filter((r) => r.health?.state === 'online').length;
  const offline = checked.filter((r) => r.health?.state === 'offline').length;
  const isChecking = rows.some((r) => r.isChecking);

  const recheckAll = useCallback(() => {
    urls.forEach((u) =>
      dispatch(projectsApi.endpoints.getProjectHealth.initiate(u, { forceRefetch: true })).unsubscribe(),
    );
  }, [dispatch, urls]);

  return { rows, total: rows.length, online, offline, isChecking, recheckAll };
}
