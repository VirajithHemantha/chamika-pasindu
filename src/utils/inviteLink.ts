/**
 * Short invitation links: /?n=sanjaya&p=2&s=1
 * p and s are positions in these lists. Links already sent to guests rely on
 * them, so only add new entries at the end; never reorder or remove any.
 */
const PREFIXES = ['', 'Mr.', 'Mrs.', 'Miss.', 'Mr. & Mrs.', 'Family', 'Dear'];
const SUFFIXES = ['ඔබට', 'ඔබ සැමට', 'ඔබ දෙපළට'];

export function buildInviteQuery(name: string, prefix: string, suffix: string): string {
  const params = new URLSearchParams({ n: name.trim() });
  const p = PREFIXES.indexOf(prefix);
  const s = SUFFIXES.indexOf(suffix);
  if (p > 0) params.set('p', String(p));
  if (s > 0) params.set('s', String(s));
  return params.toString();
}

/** Reads short links, and the older long ones (name, eprefix, title). */
export function parseInviteQuery(search: string) {
  const params = new URLSearchParams(search);
  return {
    name: params.get('n') || params.get('name') || '',
    prefix: PREFIXES[Number(params.get('p'))] || params.get('eprefix') || '',
    suffix: SUFFIXES[Number(params.get('s'))] && params.has('s')
      ? SUFFIXES[Number(params.get('s'))]
      : params.get('title') || SUFFIXES[0],
  };
}
