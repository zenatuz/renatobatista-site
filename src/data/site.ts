/** A link shown in the hero and footer.
 *  `icon` is any name from src/components/Icon.astro */
export interface SocialLink {
  url: string;
  label: string;
  icon?:
    | 'github'
    | 'linkedin'
    | 'instagram'
    | 'email'
    | 'rss'
    | 'download'
    | 'arrow-right'
    | 'arrow-left'
    | 'sun'
    | 'moon';
}

/**
 * ─────────────────────────────────────────────────────────────
 *  Site identity — the one file you must edit first.
 *  Everything on the site (titles, meta tags, footer, hero
 *  social links) reads from here.
 * ─────────────────────────────────────────────────────────────
 */
/** Production URL, derived from the `site` config (which reads the GitHub
 *  environment; `SITE` overrides it for a custom domain). */
export const siteUrl = (import.meta.env.SITE || '').replace(/\/+$/, '') || 'http://localhost:4321';

export const site = {
  /** Your full name — used for <title> and meta tags */
  title: 'Renato Batista',
  /** Short handle used after the dot in page titles ("About · rowanhale") */
  shortTitle: 'zenatuz',
  /** Default meta description for pages that don't set their own */
  description:
    'Senior Cloud & DevOps Engineer working with Azure, AWS, Kubernetes and Terraform. Notes on infrastructure, security and life along the way.',
  /** Derived from astro.config.mjs `site`; set SITE for a custom domain. */
  url: siteUrl,
  author: {
    name: 'Renato Batista',
    email: 'zenatuz@gmail.com',
    location: 'Amsterdam Area, Netherlands',
    /** Optional: link to a PDF résumé served from /public */
    resume: '/resume/Renato-Batista-Resume.pdf',
  },
  /** Shown in the hero and footer. Delete a line to remove it from both places.
   *  `icon` is any name from src/components/Icon.astro */
  socials: {
    github: { url: 'https://github.com/zenatuz', label: 'GitHub', icon: 'github' },
    linkedin: { url: 'https://linkedin.com/in/zenatuz', label: 'LinkedIn', icon: 'linkedin' },
    email: { url: 'mailto:zenatuz@gmail.com', label: 'Email', icon: 'email' },
    resume: { url: '/resume/Renato-Batista-Resume.pdf', label: 'Resume (PDF)', icon: 'download' },
    rss: { url: '/rss.xml', label: 'RSS', icon: 'rss' },
  } satisfies Record<string, SocialLink>,
};

export type SocialKey = keyof typeof site.socials;

/**
 * Prefix a root-relative path ("/img/x.jpg") with the configured base
 * path (`base` in astro.config.mjs). Anything else — external URLs,
 * mailto:/tel: links, already-prefixed paths — passes through
 * untouched. Use it for every internal link and public/ asset so the
 * site works at a subpath (e.g. GitHub Pages project sites) as well as
 * at the domain root.
 */
export const withBase = (path: string): string => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  if (!path.startsWith('/')) return path;
  if (path.startsWith(`${base}/`)) return path;
  return `${base}${path}`;
};
