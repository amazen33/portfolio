import baseResume from './resume.json';
import { career, type CareerRecord } from './career';
import { credentials } from './credentials';
import { consultantPositioning } from './services';
import { profile } from './profile';

const records: readonly CareerRecord[] = [...career].sort((a, b) => b.startDate.localeCompare(a.startDate));
export const formatCareerDate = (value: string) => {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day ?? 1)).toLocaleDateString('en-GB', {
    year: 'numeric', month: 'short', ...(day ? { day: 'numeric' } : {}), timeZone: 'UTC',
  });
};

// Preserve the CV's existing shape while sourcing career and credentials once.
export default {
  ...baseResume,
  basics: { ...baseResume.basics, label: consultantPositioning.title, summary: `${profile.experienceLabel}. ${baseResume.basics.summary}` },
  work: records.filter(record => record.section === 'work').map(record => ({
    ...record, highlights: record.highlights ?? [],
  })),
  earlier: records.filter(record => record.section === 'earlier').map(record => ({
    ...record,
    period: `${formatCareerDate(record.startDate)} – ${record.endDate ? formatCareerDate(record.endDate) : 'present'}`,
    summary: [record.summary, record.dateNote].filter(Boolean).join(' '),
  })),
  education: credentials.filter(record => record.kind === 'education').map(record => ({
    institution: record.issuer, studyType: record.title, area: formatCareerDate(record.awarded),
  })),
  certificates: [
    ...credentials.filter(record => record.kind === 'certification').map(record => ({
      name: `${record.title} · ${formatCareerDate(record.awarded)}`,
    })),
    ...baseResume.certificates,
  ],
};
