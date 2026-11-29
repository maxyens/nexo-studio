import { defineConfig } from 'astro/config';

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'NOMBRE-DEL-REPOSITORIO';
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const isUserSite = repo.endsWith('.github.io');

export default defineConfig({
  site: 'https://TU-USUARIO.github.io',
  base: isGitHubActions && !isUserSite ? `/${repo}` : '/',
  output: 'static'
});
