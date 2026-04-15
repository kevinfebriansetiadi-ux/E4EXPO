export function formatSalary(job) {
  if (!job) return '';
  if (job.employmentType === 'Volunteer' || job.honorarium) return 'Honorarium Provided';
  if (job.salaryMin === 0 && job.salaryMax === 0) return 'Stipend';
  const sym = { USD: '$', SGD: 'S$', IDR: 'Rp', EUR: '€' }[job.currency] || '$';
  const fmt = (n) => {
    if (job.currency === 'IDR') return (n / 1000000).toFixed(0) + 'M';
    if (job.hourly) return `${n}/hr`;
    if (n >= 1000) return `${Math.round(n / 1000)}k`;
    return `${n}`;
  };
  const suffix = job.equity ? ' + Equity' : '';
  return `${sym}${fmt(job.salaryMin)} – ${sym}${fmt(job.salaryMax)}${suffix}`;
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function relativeTime(iso) {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(iso);
}
