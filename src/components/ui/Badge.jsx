const variants = {
  primary: 'bg-ink text-paper',
  secondary: 'bg-lime/60 text-ink',
  tertiary: 'bg-violet text-white',
  accent: 'bg-accent text-white',
  lime: 'bg-lime/60 text-ink',
  violet: 'bg-violet text-white',
  'ink/40': 'bg-ink/10 text-ink/70',
  outline: 'bg-white border border-ink/10 text-ink',
  error: 'bg-red-100 text-red-700',
  'red-500': 'bg-red-100 text-red-700',
};

export default function Badge({ variant = 'outline', children, className = '' }) {
  return <span className={`inline-flex items-center px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] rounded ${variants[variant] || variants.outline} ${className}`}>{children}</span>;
}
