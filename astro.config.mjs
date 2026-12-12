// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Derive the public URL from GitHub's environment, either the Pages URL for a
// project repo or a custom domain set via CNAME / SITE. Local fallback keeps
// the preview at the domain root.
const repo = process.env.GITHUB_REPOSITORY || '';
const owner = process.env.GITHUB_REPOSITORY_OWNER || repo.split('/')[0];
const repoName = repo.split('/')[1] || '';
const isUserSite = repoName === `${owner}.github.io`;
const githubSite = owner ? `https://${owner}.github.io` : '';
const customSite = process.env.SITE || '';
const site = customSite || githubSite || 'http://localhost:4321';
const base = process.env.BASE_PATH || (customSite ? '/' : (!isUserSite && repoName ? `/${repoName}` : '/'));

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
});
