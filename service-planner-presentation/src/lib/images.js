const imageModules = import.meta.glob('../../images/*', { eager: true, import: 'default' });

export const images = Object.fromEntries(
  Object.entries(imageModules).map(([path, url]) => [path.split('/').pop(), url]),
);
