export const JOB_CATEGORIES = ['Corporate', 'Freelance', 'Internship', 'Campus'];
export const EXPERIENCE_LEVELS = ['Entry', 'Mid', 'Senior', 'Executive', 'Director'];
export const FIELDS = ['Technology', 'Design', 'Finance', 'Governance', 'Marketing', 'Research', 'Legal', 'Operations'];
export const WORK_TYPES = ['Remote', 'Hybrid', 'Onsite'];
export const EMPLOYMENT_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Volunteer'];

export const SEED_JOBS = [
  {
    id: 'job-1',
    title: 'Chief Technology Officer',
    company: 'QuantumDynamics',
    companyLogo: 'https://ui-avatars.com/api/?name=QD&background=0040a1&color=fff&bold=true',
    location: 'San Francisco',
    workType: 'Hybrid',
    employmentType: 'Full-time',
    category: 'Corporate',
    field: 'Technology',
    experience: 'Executive',
    salaryMin: 240000,
    salaryMax: 310000,
    currency: 'USD',
    deadline: '2026-06-15',
    postedAt: '2026-04-01',
    description: 'Lead technical strategy and architecture across cloud, AI, and platform engineering. Partner with the CEO and board to set long-range technology roadmap and scale org to 200+ engineers.',
    requirements: [
      '15+ years in software engineering, 5+ in executive leadership',
      'Proven track record scaling engineering orgs past 100 engineers',
      'Deep expertise in cloud architecture (AWS/GCP)',
      'Experience reporting to board level and fundraising'
    ],
    benefits: ['Equity package', 'Comprehensive health', 'Executive coaching', 'Unlimited PTO'],
    skills: ['Leadership', 'Cloud Architecture', 'Strategy', 'Board Management'],
    applicantCount: 32,
    aiHighlight: true,
    accent: 'tertiary'
  },
  {
    id: 'job-2',
    title: 'Summer Research Intern — Climate ML',
    company: 'Terra Labs',
    companyLogo: 'https://ui-avatars.com/api/?name=TL&background=1b6d24&color=fff&bold=true',
    location: 'Remote / London',
    workType: 'Remote',
    employmentType: 'Internship',
    category: 'Internship',
    field: 'Research',
    experience: 'Entry',
    salaryMin: 4000,
    salaryMax: 6000,
    currency: 'USD',
    deadline: '2026-07-10',
    postedAt: '2026-03-20',
    description: '12-week paid research internship applying ML to climate datasets. Work with a small team of scientists; publish findings.',
    requirements: [
      'Current undergraduate or masters student',
      'Python + ML coursework (PyTorch or scikit-learn)',
      'Interest in climate science, publishing a plus'
    ],
    benefits: ['Stipend', 'Compute credits', 'Publication credits', 'Mentorship'],
    skills: ['Python', 'PyTorch', 'Research', 'Writing'],
    applicantCount: 18,
    accent: 'secondary'
  },
  {
    id: 'job-3',
    title: 'VP of Strategy & Growth',
    company: 'FinScale Systems',
    companyLogo: 'https://ui-avatars.com/api/?name=FS&background=5400cc&color=fff&bold=true',
    location: 'New York City, NY',
    workType: 'Hybrid',
    employmentType: 'Full-time',
    category: 'Corporate',
    field: 'Finance',
    experience: 'Executive',
    salaryMin: 190000,
    salaryMax: 250000,
    currency: 'USD',
    equity: true,
    deadline: '2026-06-20',
    postedAt: '2026-04-05',
    description: 'Own go-to-market strategy for our enterprise fintech suite. Partner with product and sales to identify $10M+ ARR opportunities.',
    requirements: [
      '10+ years in strategy, consulting, or corp dev',
      'Prior fintech or SaaS experience',
      'Strong financial modeling and board-deck storytelling'
    ],
    benefits: ['Equity', '401k match', 'Health + dental', 'L&D budget'],
    skills: ['Strategy', 'GTM', 'Financial Modeling', 'SaaS'],
    applicantCount: 47,
    accent: 'primary'
  },
  {
    id: 'job-4',
    title: 'Senior Product Designer',
    company: 'Nexus Systems',
    companyLogo: 'https://ui-avatars.com/api/?name=NX&background=0056d2&color=fff&bold=true',
    location: 'San Francisco (Remote)',
    workType: 'Remote',
    employmentType: 'Full-time',
    category: 'Corporate',
    field: 'Design',
    experience: 'Senior',
    salaryMin: 160000,
    salaryMax: 210000,
    currency: 'USD',
    deadline: '2026-05-30',
    postedAt: '2026-04-08',
    description: 'Design flagship workflows for our AI platform. Own end-to-end IA, interaction, and visual for 2-3 product areas.',
    requirements: [
      '6+ years product design at B2B SaaS',
      'Strong portfolio of shipped features',
      'Fluency with Figma + design systems',
      'Bonus: motion or prototyping chops'
    ],
    benefits: ['Remote-first', 'Home office stipend', 'Equity', 'Flexible PTO'],
    skills: ['Product Design', 'Figma', 'Design Systems', 'Prototyping'],
    applicantCount: 48,
    accent: 'tertiary'
  },
  {
    id: 'job-5',
    title: 'Lead Backend Engineer',
    company: 'CloudScale IO',
    companyLogo: 'https://ui-avatars.com/api/?name=CS&background=0040a1&color=fff&bold=true',
    location: 'Remote (Global)',
    workType: 'Remote',
    employmentType: 'Full-time',
    category: 'Corporate',
    field: 'Technology',
    experience: 'Senior',
    salaryMin: 170000,
    salaryMax: 220000,
    currency: 'USD',
    deadline: '2026-05-25',
    postedAt: '2026-04-10',
    description: 'Own the infrastructure powering our real-time analytics platform. Scale from 1B to 10B events/day.',
    requirements: [
      'Strong Go or Rust experience',
      'Distributed systems at scale (Kafka, Redis, Postgres)',
      'K8s in production',
      'On-call comfort'
    ],
    benefits: ['Remote-first', 'Hardware stipend', 'Paid conferences', 'Equity'],
    skills: ['Go', 'Kubernetes', 'Redis', 'Postgres', 'Kafka'],
    applicantCount: 82,
    accent: 'primary'
  },
  {
    id: 'job-6',
    title: 'AI Research Scientist',
    company: 'Helios Labs',
    companyLogo: 'https://ui-avatars.com/api/?name=HL&background=5400cc&color=fff&bold=true',
    location: 'New York, NY',
    workType: 'Onsite',
    employmentType: 'Full-time',
    category: 'Corporate',
    field: 'Research',
    experience: 'Senior',
    salaryMin: 220000,
    salaryMax: 320000,
    currency: 'USD',
    deadline: '2026-05-18',
    postedAt: '2026-04-11',
    description: 'Research and ship novel retrieval and reasoning systems for domain-specific LLM applications.',
    requirements: [
      'PhD in ML or equivalent industry research',
      'First-author publications at top venues',
      'Strong PyTorch or JAX',
      'Production ML a plus'
    ],
    benefits: ['Compute budget', 'Publication support', 'Relocation', 'Equity'],
    skills: ['PyTorch', 'LLMs', 'Retrieval', 'Research'],
    applicantCount: 12,
    highPriority: true,
    accent: 'tertiary'
  },
  {
    id: 'job-7',
    title: 'Marketing Manager',
    company: 'Aurora Brands',
    companyLogo: 'https://ui-avatars.com/api/?name=AB&background=1b6d24&color=fff&bold=true',
    location: 'Jakarta, Indonesia',
    workType: 'Hybrid',
    employmentType: 'Full-time',
    category: 'Corporate',
    field: 'Marketing',
    experience: 'Mid',
    salaryMin: 15000000,
    salaryMax: 25000000,
    currency: 'IDR',
    deadline: '2026-06-01',
    postedAt: '2026-04-12',
    description: 'Drive integrated campaigns across SEA markets. Own paid, content, and community channels.',
    requirements: ['5+ years in marketing', 'SEA market experience', 'Data-driven'],
    benefits: ['BPJS', '13th month', 'Remote Fridays'],
    skills: ['Growth Marketing', 'SEO', 'Campaigns', 'Analytics'],
    applicantCount: 26,
    accent: 'secondary'
  },
  {
    id: 'job-8',
    title: 'Campus Ambassador — Fall Cohort',
    company: 'SmartApply',
    companyLogo: 'https://ui-avatars.com/api/?name=SA&background=0040a1&color=fff&bold=true',
    location: 'Remote',
    workType: 'Remote',
    employmentType: 'Part-time',
    category: 'Campus',
    field: 'Marketing',
    experience: 'Entry',
    salaryMin: 0,
    salaryMax: 0,
    currency: 'USD',
    honorarium: true,
    deadline: '2026-05-31',
    postedAt: '2026-04-14',
    description: 'Represent SmartApply on your campus. Run workshops, collect feedback, and build our student community.',
    requirements: ['Currently enrolled student', 'Strong communication', '5 hrs/week availability'],
    benefits: ['Stipend', 'Mentorship', 'Letter of recommendation'],
    skills: ['Communication', 'Community Building', 'Events'],
    applicantCount: 140,
    accent: 'secondary'
  },
  {
    id: 'job-9',
    title: 'Frontend Engineer (React)',
    company: 'Orbital Studio',
    companyLogo: 'https://ui-avatars.com/api/?name=OS&background=0056d2&color=fff&bold=true',
    location: 'Remote',
    workType: 'Remote',
    employmentType: 'Contract',
    category: 'Freelance',
    field: 'Technology',
    experience: 'Mid',
    salaryMin: 80,
    salaryMax: 130,
    currency: 'USD',
    hourly: true,
    deadline: '2026-05-20',
    postedAt: '2026-04-09',
    description: 'Ship polished React features for our flagship dashboard product. 6-month engagement with possible extension.',
    requirements: ['4+ years React', 'TypeScript fluent', 'Strong visual taste', 'Can ship independently'],
    benefits: ['Remote', 'Flexible hours', 'Repeat contracts'],
    skills: ['React', 'TypeScript', 'Tailwind', 'Figma'],
    applicantCount: 34,
    accent: 'primary'
  },
  {
    id: 'job-10',
    title: 'Legal Counsel — Data Privacy',
    company: 'NorthStar Legal',
    companyLogo: 'https://ui-avatars.com/api/?name=NS&background=0040a1&color=fff&bold=true',
    location: 'Singapore',
    workType: 'Hybrid',
    employmentType: 'Full-time',
    category: 'Corporate',
    field: 'Legal',
    experience: 'Senior',
    salaryMin: 180000,
    salaryMax: 240000,
    currency: 'SGD',
    deadline: '2026-07-01',
    postedAt: '2026-04-02',
    description: 'Lead data privacy and AI regulatory work across APAC. Advise product and engineering on emerging regulation.',
    requirements: ['Qualified lawyer, 8+ yrs', 'Privacy/GDPR/PDPA expertise', 'Tech industry experience'],
    benefits: ['Bonus pool', 'Health', 'Study leave'],
    skills: ['Privacy Law', 'GDPR', 'AI Regulation', 'APAC'],
    applicantCount: 21,
    accent: 'tertiary'
  }
];

export const SEED_APPLICATIONS = [
  {
    id: 'app-1',
    jobId: 'job-4',
    status: 'interview',
    step: 3,
    totalSteps: 5,
    appliedAt: '2026-04-05',
    lastUpdate: '2026-04-14',
    aiScore: 92,
    coverLetter: 'I am passionate about design systems and have shipped three at scale...',
    timeline: [
      { date: '2026-04-05', event: 'Application submitted', type: 'submitted' },
      { date: '2026-04-07', event: 'Resume reviewed', type: 'reviewed' },
      { date: '2026-04-10', event: 'Passed AI screening (92/100)', type: 'screened' },
      { date: '2026-04-14', event: 'Interview scheduled for Apr 22', type: 'interview' }
    ]
  },
  {
    id: 'app-2',
    jobId: 'job-7',
    status: 'screening',
    step: 2,
    totalSteps: 4,
    appliedAt: '2026-04-10',
    lastUpdate: '2026-04-13',
    aiScore: 81,
    coverLetter: 'My work on SEA campaigns at Tokopedia...',
    timeline: [
      { date: '2026-04-10', event: 'Application submitted', type: 'submitted' },
      { date: '2026-04-13', event: 'Recruiter shortlisted', type: 'reviewed' }
    ]
  },
  {
    id: 'app-3',
    jobId: 'job-10',
    status: 'submitted',
    step: 1,
    totalSteps: 6,
    appliedAt: '2026-04-12',
    lastUpdate: '2026-04-12',
    aiScore: null,
    coverLetter: '',
    timeline: [
      { date: '2026-04-12', event: 'Application submitted', type: 'submitted' }
    ]
  },
  {
    id: 'app-4',
    jobId: 'job-3',
    status: 'final',
    step: 5,
    totalSteps: 6,
    appliedAt: '2026-03-28',
    lastUpdate: '2026-04-14',
    aiScore: 95,
    coverLetter: 'Excited by FinScale\'s GTM thesis...',
    timeline: [
      { date: '2026-03-28', event: 'Application submitted', type: 'submitted' },
      { date: '2026-03-30', event: 'Passed AI screening (95/100)', type: 'screened' },
      { date: '2026-04-05', event: 'First-round interview', type: 'interview' },
      { date: '2026-04-10', event: 'Panel interview', type: 'interview' },
      { date: '2026-04-14', event: 'Final review — awaiting decision', type: 'final' }
    ]
  }
];

export const SEED_CANDIDATES = [
  { id: 'cand-1', jobId: 'job-5', name: 'Marcus Thorne', email: 'marcus.t@cloud-scale.io', avatar: 'https://i.pravatar.cc/80?u=marcus', aiScore: 98, stage: 'interview', skills: ['Go', 'Kubernetes', 'Redis'], experience: 8, blindId: 'CAND-7A42', notes: '' },
  { id: 'cand-2', jobId: 'job-5', name: 'Elena Rodriguez', email: 'e.rodriguez@tech.com', avatar: 'https://i.pravatar.cc/80?u=elena', aiScore: 92, stage: 'screening', skills: ['Python', 'AWS', 'FastAPI'], experience: 6, blindId: 'CAND-9B13', notes: '' },
  { id: 'cand-3', jobId: 'job-5', name: 'Jordan Smith', email: 'jordan.s@gmail.com', avatar: 'https://i.pravatar.cc/80?u=jordan', aiScore: 89, stage: 'new', skills: ['Java', 'PostgreSQL', 'Docker'], experience: 5, blindId: 'CAND-2C08', notes: '' },
  { id: 'cand-4', jobId: 'job-5', name: 'Priya Patel', email: 'priya@devmail.com', avatar: 'https://i.pravatar.cc/80?u=priya', aiScore: 87, stage: 'new', skills: ['Go', 'gRPC', 'GCP'], experience: 7, blindId: 'CAND-4E21', notes: '' },
  { id: 'cand-5', jobId: 'job-5', name: 'Alex Chen', email: 'alex.c@startup.io', avatar: 'https://i.pravatar.cc/80?u=alex', aiScore: 84, stage: 'screening', skills: ['Rust', 'Kubernetes'], experience: 4, blindId: 'CAND-8F55', notes: '' },
  { id: 'cand-6', jobId: 'job-5', name: 'Sofia Martinez', email: 'sofia.m@cloudcorp.com', avatar: 'https://i.pravatar.cc/80?u=sofia', aiScore: 82, stage: 'rejected', skills: ['Node', 'MongoDB'], experience: 3, blindId: 'CAND-3D99', notes: 'Strong, but profile is more full-stack than backend-focused.' },
  { id: 'cand-7', jobId: 'job-5', name: 'Ryan O\'Neil', email: 'ryan.o@proton.me', avatar: 'https://i.pravatar.cc/80?u=ryan', aiScore: 76, stage: 'new', skills: ['Python', 'Postgres'], experience: 4, blindId: 'CAND-1A77', notes: '' },
  { id: 'cand-8', jobId: 'job-5', name: 'Yuki Tanaka', email: 'yuki.t@mail.jp', avatar: 'https://i.pravatar.cc/80?u=yuki', aiScore: 73, stage: 'new', skills: ['Scala', 'Kafka'], experience: 6, blindId: 'CAND-6G34', notes: '' },
  { id: 'cand-9', jobId: 'job-4', name: 'Nina Kowalski', email: 'nina.k@designer.co', avatar: 'https://i.pravatar.cc/80?u=nina', aiScore: 94, stage: 'interview', skills: ['Figma', 'Design Systems'], experience: 7, blindId: 'CAND-5H12', notes: '' },
  { id: 'cand-10', jobId: 'job-4', name: 'Tomás Silva', email: 'tomas.s@pixel.studio', avatar: 'https://i.pravatar.cc/80?u=tomas', aiScore: 88, stage: 'screening', skills: ['Prototyping', 'Motion'], experience: 5, blindId: 'CAND-2J44', notes: '' },
  { id: 'cand-11', jobId: 'job-4', name: 'Amelia Brooks', email: 'amelia@work.com', avatar: 'https://i.pravatar.cc/80?u=amelia', aiScore: 85, stage: 'new', skills: ['UX Research', 'Figma'], experience: 4, blindId: 'CAND-9K07', notes: '' },
  { id: 'cand-12', jobId: 'job-4', name: 'Kenji Watanabe', email: 'kenji.w@design.jp', avatar: 'https://i.pravatar.cc/80?u=kenji', aiScore: 82, stage: 'offer', skills: ['Visual Design', 'Branding'], experience: 8, blindId: 'CAND-3L90', notes: 'Top choice.' }
];

export const SEED_NOTIFICATIONS = [
  { id: 'n-1', type: 'interview', title: 'Interview scheduled', body: 'Nexus Systems scheduled your interview for Apr 22, 2pm.', jobId: 'job-4', at: '2026-04-14T10:22:00Z', read: false },
  { id: 'n-2', type: 'score', title: 'AI score ready', body: 'Your application to FinScale Systems scored 95/100.', jobId: 'job-3', at: '2026-04-14T08:10:00Z', read: false },
  { id: 'n-3', type: 'status', title: 'Application moved to Final Review', body: 'FinScale Systems moved your application to Final Review.', jobId: 'job-3', at: '2026-04-14T08:15:00Z', read: false },
  { id: 'n-4', type: 'match', title: 'New match', body: 'We found 3 new jobs matching your profile.', at: '2026-04-13T15:00:00Z', read: true },
  { id: 'n-5', type: 'system', title: 'Profile 98% complete', body: 'Add two portfolio links to reach 100%.', at: '2026-04-12T09:00:00Z', read: true }
];

export const DEFAULT_PROFILE = {
  name: 'Elena Rodriguez',
  email: 'elena.rod@career.design',
  location: 'Barcelona, Spain',
  headline: 'Senior Product Designer · ex-Luminary',
  avatar: 'https://i.pravatar.cc/200?u=elena',
  cvFilename: 'Rodriguez_CV_2026.pdf',
  cvUploadedAt: '2026-04-10',
  links: [
    { id: 'l1', label: 'Portfolio', url: 'https://elenarodriguez.design', type: 'web' },
    { id: 'l2', label: 'GitHub', url: 'https://github.com/elenarod', type: 'code' },
    { id: 'l3', label: 'Behance', url: 'https://behance.net/elena_rod', type: 'design' }
  ],
  skills: ['Product Design', 'UI/UX Strategy', 'Design Systems', 'React Native', 'Prototyping', 'User Research'],
  experience: [
    { id: 'e1', title: 'Senior Designer', company: 'Luminary Digital', from: '2021', to: 'Present', current: true },
    { id: 'e2', title: 'UI Architect', company: 'Streamline Apps', from: '2018', to: '2021', current: false },
    { id: 'e3', title: 'Junior Designer', company: 'Creative Pulse', from: '2016', to: '2018', current: false }
  ],
  education: [
    { id: 'ed1', school: 'RCA London', degree: 'MA Design', from: '2014', to: '2016' }
  ]
};

export const SEED_TEAM = [
  { id: 't-1', name: 'Sarah Jenkins', email: 'sarah@acme.co', role: 'Admin', avatar: 'https://i.pravatar.cc/80?u=sarah', lastActive: '2h ago' },
  { id: 't-2', name: 'David Park', email: 'david@acme.co', role: 'Recruiter', avatar: 'https://i.pravatar.cc/80?u=david', lastActive: '1d ago' },
  { id: 't-3', name: 'Maya Williams', email: 'maya@acme.co', role: 'Recruiter', avatar: 'https://i.pravatar.cc/80?u=maya', lastActive: '5h ago' },
  { id: 't-4', name: 'James Liu', email: 'james@acme.co', role: 'Viewer', avatar: 'https://i.pravatar.cc/80?u=james', lastActive: '3d ago' }
];

export const SUBSCRIPTION = {
  tier: 'Premium',
  price: 'Rp 75,000/mo',
  renewsAt: '2026-05-14',
  seats: 4,
  usage: { jobsPosted: 7, jobsLimit: 'Unlimited', applicationsReviewed: 128, aiCreditsUsed: 412, aiCreditsLimit: 1000 }
};

export const KANBAN_STAGES = [
  { key: 'new', label: 'New', color: 'ink/40' },
  { key: 'screening', label: 'Screening', color: 'lime' },
  { key: 'interview', label: 'Interview', color: 'violet' },
  { key: 'offer', label: 'Offer', color: 'accent' },
  { key: 'rejected', label: 'Rejected', color: 'red-500' }
];

export const APP_STATUS_LABELS = {
  submitted: { label: 'Submitted', color: 'ink/40' },
  screening: { label: 'Screening', color: 'lime' },
  interview: { label: 'Interview', color: 'violet' },
  final: { label: 'Final Review', color: 'accent' },
  offer: { label: 'Offer', color: 'accent' },
  rejected: { label: 'Rejected', color: 'red-500' }
};
