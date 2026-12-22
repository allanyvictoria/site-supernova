import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
const slugs=['cardapio-digital','gestao-comercial','automacao-processos','agenda-digital','vitrine-digital'];
export default defineConfig({
  plugins:[react()],base:'./',
  build:{rollupOptions:{input:Object.fromEntries([['home',resolve(root,'index.html')],...slugs.map(slug=>[slug,resolve(root,'projetos',slug+'.html')])])}}
});
