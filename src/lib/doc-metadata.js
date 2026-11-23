import yaml from 'js-yaml';

export function readDocMetadata(source) {
  const block = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!block) throw new Error('Missing documentation frontmatter');
  const data = yaml.load(block[1], { schema: yaml.JSON_SCHEMA });
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid documentation frontmatter');
  for (const key of ['title', 'description']) {
    if (typeof data[key] !== 'string' || !data[key].trim()) throw new Error(`Missing documentation ${key}`);
  }
  if (data.plan !== undefined && data.plan !== 'pro') throw new Error('Documentation plan must be pro or omitted');
  if (data.availability !== undefined && data.availability !== 'hosted') throw new Error('Documentation availability must be hosted or omitted');
  return data;
}

export function docAvailabilityNote(data) {
  if (data.plan === 'pro') return 'Only available with a Pro subscription on hosted Pages CMS.';
  if (data.availability === 'hosted') return 'Only available on hosted Pages CMS.';
  return '';
}
