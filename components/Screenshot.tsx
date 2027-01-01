import React from 'react';

// Drop `assets/projects/<repo name>.{png,jpg,webp}` in and that project shows
// it. A project without one shows nothing, never an invented picture.
const SHOTS = import.meta.glob<string>('../assets/projects/*.{png,jpg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const find = (name: string) =>
  Object.entries(SHOTS).find(([path]) => path.split('/').pop()!.replace(/\.\w+$/, '') === name)?.[1];

export const Screenshot: React.FC<{ name: string; title: string; className?: string }> = ({
  name, title, className = '',
}) => {
  const src = find(name);
  return src ? <img src={src} alt={`Screenshot of ${title}`} loading="lazy" className={className} /> : null;
};
