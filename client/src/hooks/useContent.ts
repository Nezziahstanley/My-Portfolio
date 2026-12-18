import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import type {
  Award,
  Certification,
  EducationItem,
  Experience,
  GalleryItem,
  Project,
  Service,
  SiteSettings,
  Skill,
  SkillCategory
} from '../types';

// ============================================================
// FALLBACK DEFAULTS — used when Supabase is empty or missing
// Every fact below comes from the brief; nothing is invented.
// ============================================================

export const DEFAULT_SETTINGS: SiteSettings = {
  headline: 'Web Developer | Virtual Assistant | Graphics Designer',
  intro:
    "I build responsive websites and practical web applications, support businesses with digital and administrative tasks, and create engaging visual designs. I enjoy solving problems through technology, learning continuously and turning ideas into useful digital solutions.",
  profile_photo_url: null,
  email: 'chosenmopol2003@gmail.com',
  linkedin_url: 'https://www.linkedin.com/in/stanley-azubuike-vincent-6348a6430/',
  github_url: 'https://github.com/Nezziahstanley',
  stc_url: 'https://stanley-tech-connect.onrender.com',
  location: 'Cross River State, Nigeria',
  cv_url: null,
  availability_status: 'unknown'
};

// ------------------------------------------------------------
// Experience
// ------------------------------------------------------------

const DEFAULT_EXPERIENCE: Experience[] = [
  {
    id: 'exp-stc',
    role: 'Founder & Web Developer',
    organization: 'Stanley Tech Connect (STC)',
    start_date: 'October 2025',
    end_date: null,
    description: 'Independent technology initiative focused on digital solutions and technology services.',
    bullets: [
      'Founded an independent technology initiative focused on digital solutions and technology services.',
      'Design and develop responsive websites and web applications.',
      'Work on frontend and backend integration, databases and deployment.',
      'Provide website development, IT support and digital technology services.',
      'Explore technology training and practical digital solutions.'
    ]
  },
  {
    id: 'exp-freelance',
    role: 'Freelance Web Developer',
    organization: 'Independent Projects',
    start_date: '2026',
    end_date: null,
    description: 'Freelance website and web application development for individual student clients.',
    bullets: [
      'Developed and tested approximately 15 student-related web projects.',
      'Built websites and web applications with frontend interfaces, backend functionality and database integration.',
      'Used HTML, CSS, JavaScript, PHP and MySQL across projects.',
      'Tested and demonstrated websites locally using XAMPP.'
    ]
  },
  {
    id: 'exp-pacific',
    role: 'Web Developer',
    organization: 'Pacific Computer and Management College',
    start_date: '2024',
    end_date: '2025',
    description: '',
    bullets: [
      'Worked on web development-related activities.',
      'Applied website design and development skills.',
      'Gained practical exposure to computer and technology operations.'
    ]
  },
  {
    id: 'exp-tf03',
    role: 'Manager / Computer Operator',
    organization: 'TF-03 Gora Business Center',
    start_date: '2022',
    end_date: null,
    description: '',
    bullets: [
      'Supported business-centre operations.',
      'Handled computer operations and customer services.',
      'Assisted with document processing and related digital services.'
    ]
  },
  {
    id: 'exp-emab',
    role: 'Computer Operator',
    organization: 'Emab Plaza',
    start_date: '2022',
    end_date: null,
    description: '',
    bullets: [
      'Handled computer-related operations and customer requests.',
      'Assisted with digital services and general computer tasks.'
    ]
  },
  {
    id: 'exp-legend',
    role: 'Manager / Computer Operator',
    organization: 'Legend Computers and Schools Accessories',
    start_date: '2021',
    end_date: null,
    description: '',
    bullets: [
      'Managed daily computer business operations.',
      'Assisted customers with computer-related services.',
      'Handled computer operations and document-related tasks.',
      'Supported the management of computer and school accessory services.'
    ]
  },
  {
    id: 'exp-it',
    role: 'Industrial Training (IT)',
    organization: 'Federal Polytechnic Ugep',
    start_date: '1 year',
    end_date: null,
    description: 'Industrial Training connected to Computer Science education.',
    bullets: [
      'Completed Industrial Training connected to Computer Science education.',
      'Gained practical exposure to IT and computer-related activities.'
    ]
  }
];

// ------------------------------------------------------------
// Projects (featured / portfolio)
// ------------------------------------------------------------

const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'p-stc',
    title: 'Stanley Tech Connect',
    slug: 'stanley-tech-connect',
    description:
      'A founder-led technology initiative focused on web development, software solutions, IT support and digital skills development.',
    technologies: [],
    status: 'published',
    is_featured: true,
    live_url: 'https://stanley-tech-connect.onrender.com',
    repo_url: null,
    image_url: null,
    category_name: 'Web Development'
  },
  {
    id: 'p-sa',
    title: 'SmartAcademic',
    slug: 'smartacademic',
    description:
      'An academic technology project designed to support student academic activities and provide useful digital academic services.',
    technologies: [],
    status: 'published',
    is_featured: true,
    live_url: 'https://smartacademic-1.onrender.com',
    repo_url: null,
    image_url: null,
    category_name: 'Academic Technology Projects'
  },
  {
    id: 'p-fpu',
    title: 'FPU School Systems',
    slug: 'fpu-school-systems',
    description:
      'A school management and academic administration platform designed around student and institutional workflows.',
    technologies: [],
    status: 'published',
    is_featured: true,
    live_url: 'https://fpu-school-systems.onrender.com',
    repo_url: null,
    image_url: null,
    category_name: 'Web Development'
  },
  {
    id: 'p-skilltrace',
    title: 'SkillTrace',
    slug: 'skilltrace',
    description:
      'An installable Progressive Web Application concept for skills development, evidence verification, competency assessment, analytics and digital credentials. Intended for a pilot at Federal Polytechnic Ugep.',
    technologies: ['React', 'TypeScript', 'PWA'],
    status: 'in_development',
    is_featured: true,
    live_url: null,
    repo_url: null,
    image_url: null,
    category_name: 'Software Development'
  },
  {
    id: 'p-research',
    title: 'SmartAcademic Research Presentation',
    slug: 'smartacademic-research',
    description:
      'Research and presentation work associated with the 1st ASUP International Hybrid Conference 2026. Co-author with Dr. Wilson Felix Bassey.',
    technologies: [],
    status: 'published',
    is_featured: false,
    live_url: null,
    repo_url: null,
    image_url: null,
    category_name: 'Research and Presentations'
  }
];

// ------------------------------------------------------------
// Skills — Node.js included, Next.js excluded
// ------------------------------------------------------------

const DEFAULT_SKILLS: SkillCategory[] = [
  {
    id: 1,
    name: 'Soft Skills',
    skills: [
      { id: 's1', name: 'Time Management', level: 'working' },
      { id: 's2', name: 'Attention to Detail', level: 'working' },
      { id: 's3', name: 'Communication', level: 'working' },
      { id: 's4', name: 'Problem-Solving', level: 'working' },
      { id: 's5', name: 'Adaptability', level: 'working' },
      { id: 's6', name: 'Team Collaboration', level: 'working' }
    ]
  },
  {
    id: 2,
    name: 'Technical Proficiency',
    skills: [
      { id: 't1', name: 'HTML5', level: 'strong' },
      { id: 't2', name: 'CSS3', level: 'strong' },
      { id: 't3', name: 'JavaScript', level: 'strong' },
      { id: 't4', name: 'React', level: 'working' },
      { id: 't5', name: 'TypeScript', level: 'working' },
      { id: 't6', name: 'Tailwind CSS', level: 'working' },
      { id: 't7', name: 'Node.js', level: 'working' },
      { id: 't8', name: 'PHP', level: 'strong' },
      { id: 't9', name: 'MySQL', level: 'strong' },
      { id: 't10', name: 'Supabase', level: 'working' },
      { id: 't11', name: 'PostgreSQL', level: 'working' },
      { id: 't12', name: 'Git and GitHub', level: 'working' },
      { id: 't13', name: 'Website Deployment and Maintenance', level: 'working' },
      { id: 't14', name: 'Database Management', level: 'working' },
      { id: 't15', name: 'Microsoft Office', level: 'working' },
      { id: 't16', name: 'Google Workspace', level: 'working' }
    ]
  },
  {
    id: 3,
    name: 'Graphics and Creative Design',
    skills: [
      { id: 'g1', name: 'Canva Design', level: 'strong' },
      { id: 'g2', name: 'CorelDRAW', level: 'working' },
      { id: 'g3', name: 'Microsoft Publisher', level: 'working' },
      { id: 'g4', name: 'Digital Content Design', level: 'working' },
      { id: 'g5', name: 'Visual Communication', level: 'working' }
    ]
  },
  {
    id: 4,
    name: 'Administrative and Productivity',
    skills: [
      { id: 'a1', name: 'Data Entry', level: 'strong' },
      { id: 'a2', name: 'Internet Research', level: 'strong' },
      { id: 'a3', name: 'Document Preparation', level: 'working' },
      { id: 'a4', name: 'Email Management', level: 'working' },
      { id: 'a5', name: 'Customer Service', level: 'working' },
      { id: 'a6', name: 'Administrative Support', level: 'working' },
      { id: 'a7', name: 'Records Management', level: 'working' },
      { id: 'a8', name: 'Basic Data Analysis', level: 'working' },
      { id: 'a9', name: 'Spreadsheet Management', level: 'working' }
    ]
  }
];

// ------------------------------------------------------------
// Education
// ------------------------------------------------------------

const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: 'e1',
    qualification: 'National Diploma in Computer Science',
    institution: 'Federal Polytechnic Ugep',
    period: '2023–2025',
    details: 'CGPA: 3.68 — Distinction'
  },
  {
    id: 'e2',
    qualification: 'Diploma in Computer',
    institution: 'Merited Favour Cyber Cafe',
    period: '2019–2020',
    details: ''
  },
  {
    id: 'e3',
    qualification: 'SSCE',
    institution: 'Government Secondary School, Anong Ekureku',
    period: '2014–2020',
    details: ''
  },
  {
    id: 'e4',
    qualification: 'First School Leaving Certificate',
    institution: 'Community Primary School Agbara Ekureku',
    period: '2009–2014',
    details: ''
  }
];

// ------------------------------------------------------------
// Certifications
// ------------------------------------------------------------

const DEFAULT_CERTIFICATIONS: Certification[] = [
  { id: 'c1', title: 'Virtual Assistance', issuer: 'Express Tech Academy', issued_date: '2026', image_url: null, file_url: null },
  { id: 'c2', title: 'Basic Data Analytics', issuer: 'BRIHCON', issued_date: '2026', image_url: null, file_url: null },
  { id: 'c3', title: 'Python Coder — Top 10%', issuer: 'Credmark', issued_date: 'September 2026', image_url: null, file_url: null },
  { id: 'c4', title: 'Vue.js Coder — Top 10%', issuer: 'Credmark', issued_date: 'September 2026', image_url: null, file_url: null },
  { id: 'c5', title: 'PyTorch Coder — Top 10%', issuer: 'Credmark', issued_date: 'September 2026', image_url: null, file_url: null },
  { id: 'c6', title: 'TensorFlow Coder — Top 30%', issuer: 'Credmark', issued_date: 'September 2026', image_url: null, file_url: null },
  { id: 'c7', title: 'Certificate of Authorship', issuer: '1st ASUP International Hybrid Conference', issued_date: '2026', image_url: null, file_url: null },
  { id: 'c8', title: 'Certificate of Presentation', issuer: '1st ASUP International Hybrid Conference', issued_date: '2026', image_url: null, file_url: null }
];

// ------------------------------------------------------------
// Awards
// ------------------------------------------------------------

const DEFAULT_AWARDS: Award[] = [
  {
    id: 'a1',
    title: 'FPUINVENT 2026 — Overall Best',
    description: '',
    awarded_date: 'February 2026',
    image_url: null
  },
  {
    id: 'a2',
    title: 'Certificate of Honour — SUG Parliament',
    description: 'Student Union Government, Federal Polytechnic Ugep. Honourable Speaker / Senate President, Parliament, 2024/2025.',
    awarded_date: '22 August 2025',
    image_url: null
  },
  {
    id: 'a3',
    title: 'Certificate of Return — SUG Parliamentary Election',
    description: '',
    awarded_date: '2023/2024',
    image_url: null
  },
  {
    id: 'a4',
    title: 'Certificate of Authorship',
    description: '1st ASUP International Hybrid Conference 2026.',
    awarded_date: 'November 2026',
    image_url: null
  },
  {
    id: 'a5',
    title: 'Certificate of Presentation',
    description: '1st ASUP International Hybrid Conference 2026.',
    awarded_date: 'November 2026',
    image_url: null
  },
  {
    id: 'a6',
    title: 'Certificate of Return — Dean of Students',
    description: 'Federal Polytechnic Ugep, participation in election representing the school.',
    awarded_date: '2025',
    image_url: null
  }
];

// ------------------------------------------------------------
// Services
// ------------------------------------------------------------

const DEFAULT_SERVICES: Service[] = [
  {
    id: 'sv1',
    title: 'Web Development',
    description: 'Responsive websites and web applications built for real-world use.',
    features: [
      'Responsive website development',
      'Business websites',
      'Portfolio websites',
      'Landing pages',
      'Web application development',
      'Website maintenance'
    ]
  },
  {
    id: 'sv2',
    title: 'Software and Database Development',
    description: 'Database-driven applications and backend work.',
    features: [
      'Database-driven applications',
      'PHP and MySQL applications',
      'API integration',
      'Database design and management',
      'Application troubleshooting'
    ]
  },
  {
    id: 'sv3',
    title: 'Virtual Assistance',
    description: 'Reliable digital and administrative support for businesses.',
    features: [
      'Administrative support',
      'Data entry',
      'Internet research',
      'Document preparation',
      'Email support',
      'Customer service'
    ]
  },
  {
    id: 'sv4',
    title: 'Graphics Design',
    description: 'Engaging visual designs for promotion and communication.',
    features: [
      'Business flyers',
      'Promotional graphics',
      'Social media designs',
      'Posters',
      'Basic branding materials'
    ]
  }
];

// ------------------------------------------------------------
// Graphics gallery (placeholders until real designs uploaded)
// ------------------------------------------------------------

const DEFAULT_GALLERY: GalleryItem[] = [
  { id: 'gl1', title: 'Sample — Social Media Design', description: 'Placeholder until real design is uploaded.', category: 'Social Media Designs', image_url: '', is_featured: false, is_placeholder: true },
  { id: 'gl2', title: 'Sample — Promotional Flyer', description: 'Placeholder until real design is uploaded.', category: 'Promotional Flyers', image_url: '', is_featured: false, is_placeholder: true },
  { id: 'gl3', title: 'Sample — Business Graphic', description: 'Placeholder until real design is uploaded.', category: 'Business Graphics', image_url: '', is_featured: false, is_placeholder: true },
  { id: 'gl4', title: 'Sample — Branding', description: 'Placeholder until real design is uploaded.', category: 'Branding and Visual Identity', image_url: '', is_featured: false, is_placeholder: true },
  { id: 'gl5', title: 'Sample — Poster', description: 'Placeholder until real design is uploaded.', category: 'Posters', image_url: '', is_featured: false, is_placeholder: true },
  { id: 'gl6', title: 'Sample — Certificate Design', description: 'Placeholder until real design is uploaded.', category: 'Certificates and Document Designs', image_url: '', is_featured: false, is_placeholder: true }
];

// ============================================================
// Fetch helper
// ============================================================

function useTable<T>(loader: () => Promise<T[]>, fallback: T[]) {
  const [data, setData] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) {
        setLoading(false);
        return;
      }
      try {
        const rows = await loader();
        if (alive && rows.length > 0) setData(rows);
      } catch (e) {
        console.warn('[useTable] fetch failed, using fallback:', e);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [loader]);

  return { data, loading };
}

// ============================================================
// Public hooks
// ============================================================

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!isSupabaseConfigured) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await supabase
          .from('site_settings')
          .select('*')
          .eq('id', 1)
          .maybeSingle();
        if (alive && data) setSettings({ ...DEFAULT_SETTINGS, ...data });
      } catch (e) {
        console.warn('[useSettings]', e);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return { settings, loading };
}

export function useProjects() {
  return useTable<Project>(async () => {
    const { data, error } = await supabase
      .from('projects')
      .select('*, project_categories(name)')
      .in('status', ['published', 'in_development'])
      .order('sort_order');
    if (error) throw error;
    return (data ?? []).map((p: any) => ({
      ...p,
      category_name: p.project_categories?.name ?? undefined
    }));
  }, DEFAULT_PROJECTS);
}

export function useSkills() {
  const { data: skills, loading } = useTable<Skill>(async () => {
    const { data, error } = await supabase
      .from('skills')
      .select('*, skill_categories(id, name)')
      .order('sort_order');
    if (error) throw error;
    return (data ?? []).map((s: any) => ({
      ...s,
      category_name: s.skill_categories?.name ?? 'Other'
    }));
  }, []);

  const { data: cats, loading: cloading } = useTable(
    async () => {
      const { data, error } = await supabase
        .from('skill_categories')
        .select('*')
        .order('sort_order');
      if (error) throw error;
      return data ?? [];
    },
    []
  );

  if (skills.length === 0 && !loading && !cloading) {
    return { data: DEFAULT_SKILLS, loading: false };
  }

  const grouped: SkillCategory[] =
    cats.length > 0
      ? cats.map((c: any) => ({
          id: c.id,
          name: c.name,
          skills: skills.filter((s) => s.category_name === c.name)
        }))
      : DEFAULT_SKILLS;

  return { data: grouped, loading: loading || cloading };
}

export function useExperience() {
  return useTable<Experience>(async () => {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('sort_order');
    if (error) throw error;
    return data ?? [];
  }, DEFAULT_EXPERIENCE);
}

export function useEducation() {
  return useTable<EducationItem>(async () => {
    const { data, error } = await supabase
      .from('education')
      .select('*')
      .order('sort_order');
    if (error) throw error;
    return data ?? [];
  }, DEFAULT_EDUCATION);
}

export function useCertifications() {
  return useTable<Certification>(async () => {
    const { data, error } = await supabase
      .from('certifications')
      .select('*')
      .order('sort_order');
    if (error) throw error;
    return data ?? [];
  }, DEFAULT_CERTIFICATIONS);
}

export function useAwards() {
  return useTable<Award>(async () => {
    const { data, error } = await supabase
      .from('awards')
      .select('*')
      .order('sort_order');
    if (error) throw error;
    return data ?? [];
  }, DEFAULT_AWARDS);
}

export function useServices() {
  return useTable<Service>(async () => {
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('sort_order');
    if (error) throw error;
    return data ?? [];
  }, DEFAULT_SERVICES);
}

export function useGallery() {
  return useTable<GalleryItem>(async () => {
    const { data, error } = await supabase
      .from('gallery_items')
      .select('*')
      .order('sort_order');
    if (error) throw error;
    return data ?? [];
  }, DEFAULT_GALLERY);
}

// ============================================================
// Freelance 15 projects — websites tested locally with XAMPP
// Renamed to FREELANCE_WEBSITES to reflect they are websites,
// not installable apps. Update imports in Projects.tsx (see note).
// ============================================================

export const FREELANCE_WEBSITES = [
  'Pharmacy Information Management System',
  'Laundry Services Management System',
  'Automated Real Estate Booking System',
  'Online Residential Accommodation Finder in Ugep',
  'Restaurant Management System for Adision Hotel, Ugep',
  'Online Food Ordering System for Madam Gift Restaurant, Ugep',
  'Web-Based Online Bike Ordering System for Urban Transportation',
  'Farmers-Buyers Linkage System',
  'Automated Auction Platform for Second-Hand Goods for Ugep Marketers',
  'Online Birth and Death Registration System for General Hospital Ugep',
  'Laundry Management System for Mary Dry Cleaning Services',
  'Fuel Station Daily Sales Reporting System — Alipy Enterprise, Ugep',
  'E-Commerce System — Ntankpo Special Snuff Nigeria Limited',
  'Payroll Management System',
  'Online Makeup and Beauty Product Marketplace — GlowMart'
] as const;

export const FREELANCE_STACK = ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'XAMPP'] as const;

export const FREELANCE_NOTE =
  'Fifteen websites built for individual student clients across different real-world domains. All were developed, tested and demonstrated locally using XAMPP. They are not publicly hosted.';