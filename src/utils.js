export const isProjectPage = /\/projetos\/[^/]+\.html$/.test(window.location.pathname);
export const rootPrefix = isProjectPage ? '../' : './';
export const asset = (name) => `${rootPrefix}assets/${name}`;
export const projectHref = (slug) => `${rootPrefix}projetos/${slug}.html`;
