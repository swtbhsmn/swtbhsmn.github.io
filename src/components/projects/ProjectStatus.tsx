import { RefreshCw } from 'lucide-react';
import { useGetProjectHealthQuery } from '../../store/projectsApi';

type Props = {
  url: string;
  /** `pill` sits on images; `inline` is for text rows; `detail` adds latency + recheck. */
  variant?: 'pill' | 'inline' | 'detail';
};

const timeAgo = (ts: number) => {
  const s = Math.round((Date.now() - ts) / 1000);
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  return m < 60 ? `${m} min ago` : `${Math.round(m / 60)} h ago`;
};

export const ProjectStatus = ({ url, variant = 'pill' }: Props) => {
  const { data, isFetching, refetch } = useGetProjectHealthQuery(url);

  const state = isFetching || !data ? 'checking' : data.state;
  const tone = {
    checking: { dot: 'bg-slate-400', ping: 'bg-slate-400', text: 'text-slate-600 dark:text-slate-300', label: 'Checking…' },
    online: { dot: 'bg-emerald-500', ping: 'bg-emerald-400', text: 'text-emerald-700 dark:text-emerald-300', label: 'Online' },
    offline: { dot: 'bg-red-500', ping: 'bg-red-400', text: 'text-red-700 dark:text-red-300', label: 'Down' },
  }[state];

  const dot = (
    <span className="relative flex h-2 w-2">
      {state !== 'offline' && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${tone.ping}`} />}
      <span className={`relative inline-flex h-2 w-2 rounded-full ${tone.dot}`} />
    </span>
  );

  if (variant === 'pill') {
    return (
      <span
        role="status"
        className={`inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur dark:bg-slate-900/90 ${tone.text}`}
      >
        {dot}
        {tone.label}
      </span>
    );
  }

  if (variant === 'inline') {
    return (
      <span role="status" className={`inline-flex items-center gap-1.5 text-xs font-semibold ${tone.text}`}>
        {dot}
        {tone.label}
      </span>
    );
  }

  return (
    <div role="status" className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className={`inline-flex items-center gap-2 font-semibold ${tone.text}`}>
        {dot}
        {state === 'online' ? 'Online' : state === 'offline' ? 'Down' : 'Checking…'}
      </span>
      {data?.state === 'online' && !isFetching && (
        <span className="text-sm text-slate-500 dark:text-slate-400">Responded in {data.latencyMs} ms</span>
      )}
      {data?.state === 'offline' && !isFetching && (
        <span className="text-sm text-slate-500 dark:text-slate-400">
          {data.reason === 'timeout' ? 'No response within 8 s' : 'Host unreachable'}
        </span>
      )}
      {data && !isFetching && (
        <span className="text-sm text-slate-400 dark:text-slate-500">· checked {timeAgo(data.checkedAt)}</span>
      )}
      <button
        type="button"
        onClick={() => refetch()}
        disabled={isFetching}
        className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 disabled:opacity-50 dark:text-primary-400"
      >
        <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} /> Recheck
      </button>
    </div>
  );
};
