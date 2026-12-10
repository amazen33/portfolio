// Static sitemap generated at build time.
import { profile } from '../data/profile';
import { architectureNotes } from '../data/architectureNotes';
import { additionalCaseStudies, caseStudyPath } from '../data/caseStudyRoutes';

const paths = ['/', '/services', '/credentials', '/work', '/work/twinfra', '/work/streaming-rag', '/work/iot-ee', '/writing', '/writing/psaf', '/cv', '/how-i-work', '/about', '/contact', ...architectureNotes.map(note => `/writing/${note.id}`), ...additionalCaseStudies.map(item => caseStudyPath(item.id))];

export function GET(): Response {
  const urls = paths.map((p) => `  <url><loc>${new URL(p, profile.site).toString()}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
