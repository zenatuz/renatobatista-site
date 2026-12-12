export type Locale = 'pt' | 'en';

export const locales: Locale[] = ['pt', 'en'];
export const defaultLocale: Locale = 'pt';

/** UI strings. Content posts are translated separately in the blog collection. */
const strings = {
  pt: {
    description:
      'Engenheiro Cloud & DevOps sênior, com Azure, AWS, Kubernetes e Terraform. Notas sobre infraestrutura, segurança e a vida pelo caminho.',
    navHome: 'Início',
    navWork: 'Carreira',
    navBlog: 'Blog',
    brand: 'zenatuz',
    greeting: 'Olá, eu sou',
    bio: 'Construo e opero plataformas cloud. Passo a maior parte do tempo com Azure, Kubernetes e Terraform — com forte foco em segurança e confiabilidade. Também escrevo aqui, em português e inglês.',
    heroAlt: 'Retrato de Renato Batista',
    resumeLabel: 'Currículo (PDF)',
    rssLabel: 'RSS',
    homeTitle: 'Início',
    workTitle: 'Carreira',
    workEyebrow: 'Carreira',
    workDescription: 'Experiência profissional e habilidades.',
    blogTitle: 'Blog',
    blogEyebrow: 'Blog',
    blogDescription: 'Notas, ensaios e algumas divagações — tudo o que escrevi ultimamente.',
    blogHeading: 'Escritos',
    blogIntro: 'Coisas que estou aprendendo, construindo ou pensando — às vezes técnicas, às vezes não.',
    blogBack: 'Voltar ao blog',
    readingTime: 'min de leitura',
    updated: 'atualizado',
    by: 'Por',
    tagEyebrow: 'Tag',
    posts: 'posts',
    post: 'post',
    experienceEyebrow: 'Experiência',
    experienceHeading: 'Onde trabalhei',
    experiencePresent: 'Presente',
    earlier: 'Anteriormente:',
    educationEyebrow: 'Formação',
    educationHeading: 'Formação',
    skillsEyebrow: 'Habilidades',
    skillsHeading: 'Com o que trabalho',
    notFoundTitle: '404',
    notFoundDescription: 'Página não encontrada',
    notFoundText:
      'Parece que esta página teve um problema de autorização — você não tem acesso (ou ela nunca existiu). De todo modo, aqui está o caminho de volta.',
    notFoundBack: 'Voltar ao início',
    switchLabel: 'Idioma',
    switchEn: 'English',
    switchPt: 'Português',
  },
  en: {
    description:
      'Senior Cloud & DevOps Engineer working with Azure, AWS, Kubernetes and Terraform. Notes on infrastructure, security and life along the way.',
    navHome: 'Home',
    navWork: 'Work',
    navBlog: 'Blog',
    brand: 'zenatuz',
    greeting: "Hello, I'm",
    bio: 'I build and run cloud platforms. Most of my time goes to Azure, Kubernetes and Terraform — with a strong bias toward security and reliability. I also write here, in Portuguese and English.',
    heroAlt: 'Portrait of Renato Batista',
    resumeLabel: 'Resume (PDF)',
    rssLabel: 'RSS',
    homeTitle: 'Home',
    workTitle: 'Work',
    workEyebrow: 'Work',
    workDescription: 'Work experience and skills.',
    blogTitle: 'Blog',
    blogEyebrow: 'Blog',
    blogDescription: "Notes, essays, and the occasional tangent — everything I've written lately.",
    blogHeading: 'Writings',
    blogIntro: "Things I'm learning, building, or thinking about — sometimes technical, sometimes not.",
    blogBack: 'Back to blog',
    readingTime: 'min read',
    updated: 'updated',
    by: 'By',
    tagEyebrow: 'Tag',
    posts: 'posts',
    post: 'post',
    experienceEyebrow: 'Experience',
    experienceHeading: "Where I've worked",
    experiencePresent: 'Present',
    earlier: 'Earlier:',
    educationEyebrow: 'Education',
    educationHeading: 'Education',
    skillsEyebrow: 'Skills',
    skillsHeading: 'What I work with',
    notFoundTitle: '404',
    notFoundDescription: 'Page not found',
    notFoundText:
      "Looks like this page hit an authorization error — you don't have access to it (or it never existed). Either way, here's the way back.",
    notFoundBack: 'Back home',
    switchLabel: 'Language',
    switchEn: 'English',
    switchPt: 'Português',
  },
} satisfies Record<Locale, Record<string, string>>;

export type Strings = (typeof strings)['pt'];
export const t = (locale: Locale): Strings => strings[locale];

/** True when the current URL is under the English locale, with or without a
 *  base path (GitHub Pages project sites serve the site under /<repo>). */
export const isEnglishPath = (pathname: string): boolean => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const path = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return path.startsWith('/en/') || path === '/en';
};

/** Prefix a path with the locale. Default locale lives at the root. */
export const localizedPath = (locale: Locale, path: string): string => {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return locale === 'pt' ? clean || '/' : `/en${clean}` || '/en/';
};

/** Seed script for the home page: PT default, EN when the browser prefers it. */
export const localeRedirectScript = `
(function () {
  var base = ${JSON.stringify(import.meta.env.BASE_URL)}.replace(/\\/$/, '');
  var KEY = 'site-lang';
  var saved = localStorage.getItem(KEY);
  if (saved === 'pt' || saved === 'en') {
    if (saved === 'en' && location.pathname === base + '/') location.replace(base + '/en/');
    return;
  }
  var langs = navigator.languages || [navigator.language || ''];
  var first = String(langs[0] || navigator.language || '').toLowerCase();
  if (first.indexOf('pt') !== 0) location.replace(base + '/en/');
})();
`;
