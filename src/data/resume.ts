export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  badges?: string[];
}

export interface Education {
  degree: string;
  field: string;
  school: string;
  start: string;
  end: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

/** Work history — newest first. Source: ~/projects/cv/content/02-experience.md */
export const experience: Experience[] = [
  {
    role: 'Senior Azure Cloud Engineer',
    company: 'Nokia',
    location: 'Amsterdam Area, Netherlands',
    start: 'Feb 2022',
    end: 'Present',
    current: true,
    summary: 'Cloud platform engineering for a large telecom environment: Azure landing zones, AKS and infrastructure as code.',
    bullets: [
      'Designed and delivered Azure landing zones following the Microsoft Cloud Adoption Framework.',
      'Provisioned and operated AKS clusters, including upgrades, node pools, autoscaling and resource optimization.',
      'Built and standardized Terraform modules and Helm charts for repeatable workload delivery.',
      'Improved observability with Prometheus, Grafana, Azure Monitor and Log Analytics.',
    ],
    badges: ['Azure', 'AKS', 'Terraform', 'Helm', 'Kubernetes'],
  },
  {
    role: 'Cloud Engineer',
    company: 'KPMG',
    location: 'Portugal',
    start: 'Oct 2021',
    end: 'Jan 2022',
    summary: 'Cloud infrastructure and DevOps work for enterprise clients.',
    bullets: [
      'Delivered cloud infrastructure with Terraform and Azure DevOps pipelines.',
      'Worked with application teams on deployment automation and security scanning.',
    ],
    badges: ['Azure', 'Terraform', 'Azure DevOps'],
  },
  {
    role: 'Senior DevOps Engineer',
    company: 'Houser Denc',
    location: 'Brazil',
    start: 'Feb 2020',
    end: 'Sep 2021',
    summary: 'Platform and DevSecOps engineering across on-premises and cloud environments.',
    bullets: [
      'Built CI/CD pipelines with Azure DevOps and GitLab CI.',
      'Applied security scanning to pipelines with Trivy, Semgrep, Checkov and Gitleaks.',
      'Supported on-call rotations, incident response and blameless postmortems.',
    ],
    badges: ['Kubernetes', 'GitLab CI', 'DevSecOps'],
  },
  {
    role: 'DevOps Engineer',
    company: 'Houser',
    location: 'Goiânia, Brazil',
    start: 'Jan 2018',
    end: 'Jan 2020',
    summary: 'Infrastructure automation and container platform work.',
    bullets: [
      'Automated environment provisioning with Ansible, Bash and Python.',
      'Introduced Docker and Kubernetes for local and production workloads.',
    ],
    badges: ['Ansible', 'Docker', 'Kubernetes'],
  },
  {
    role: 'Consultor DevOps / SRE',
    company: 'SENAC Goiás',
    location: 'Goiânia, Brazil',
    start: 'Feb 2016',
    end: 'Dec 2017',
    summary: 'Consulting and teaching on infrastructure, containers and reliability.',
    bullets: [
      'Delivered infrastructure and DevOps consulting engagements.',
      'Taught Linux, networking and infrastructure automation.',
    ],
  },
  {
    role: 'Analista de Infraestrutura',
    company: 'SENAC Goiás',
    location: 'Goiânia, Brazil',
    start: 'Jan 2012',
    end: 'Jan 2016',
    summary: 'Linux administration, networking and infrastructure support.',
    bullets: [
      'Administered Linux servers and network services.',
      'Supported internal systems and users.',
    ],
  },
];

/** Earlier roles — compact rows under the main timeline */
export const earlierRoles: { role: string; company: string; start: string; end: string }[] = [
  { role: 'Analista de Suporte', company: 'SENAC Goiás', start: '2009', end: '2011' },
  { role: 'Estagiário em Infraestrutura', company: 'SENAC Goiás', start: '2008', end: '2009' },
];

/** Source: ~/projects/cv/content/03-education.md */
export const education: Education[] = [
  {
    degree: 'Bachelor of Technology',
    field: 'Information Security',
    school: 'Faculdade de Tecnologia Senac Goiás',
    start: '2008',
    end: '2011',
  },
];

/** Source: ~/projects/cv/content/04-skills.md */
export const skillGroups: SkillGroup[] = [
  { title: 'Cloud & Platforms', skills: ['Microsoft Azure', 'AWS', 'Entra ID', 'Cloud Architecture (CAF)', 'Linux', 'Networking'] },
  { title: 'Kubernetes & Containers', skills: ['Vanilla Kubernetes', 'AKS', 'EKS', 'OpenShift', 'Docker', 'Helm'] },
  { title: 'Infrastructure as Code', skills: ['Terraform', 'Packer', 'Ansible', 'Bash', 'Python'] },
  { title: 'CI/CD & DevSecOps', skills: ['Azure DevOps', 'GitLab CI', 'Trivy', 'Semgrep', 'Checkov', 'Gitleaks'] },
  { title: 'Observability', skills: ['Prometheus', 'Grafana', 'Azure Monitor', 'Log Analytics'] },
];

export const typingRoles = [
  'cloud engineer',
  'platform engineer',
  'kubectl wrangler',
  'terraform enthusiast',
];
