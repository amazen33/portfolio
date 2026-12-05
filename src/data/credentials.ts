export const credentialCategories = {
  technical: 'Skill & Mastery Proofs',
  international: 'Beyond Egypt / Cross-Border GCC Proofs',
} as const;

export type EvidenceStatus = 'Documentary evidence reviewed' | 'CV record; supporting document pending';

interface CredentialBase {
  id: string;
  title: string;
  issuer: string;
  category: keyof typeof credentialCategories | 'foundation';
  evidenceStatus: EvidenceStatus;
  summary: string;
  pdf?: `/credentials/sanitized/${string}.pdf`;
  preview?: {
    src: `/credentials/sanitized/${string}`;
    alt: string;
  };
}

export type Credential = CredentialBase & (
  | { kind: 'education' | 'certification'; awarded: string; careerId?: never }
  | { kind: 'employment-endorsement'; careerId: string; awarded?: never }
);

// Public metadata only. Preview assets can be added after sanitized copies are reviewed.
export const credentials = [
  {
    id: 'commerce-accounting', kind: 'education', category: 'foundation',
    title: 'Bachelor of Commerce (Accounting)', issuer: 'Cairo University',
    awarded: '2001-05', evidenceStatus: 'Documentary evidence reviewed',
    summary: 'Accounting graduate, May 2001 according to the degree. The updated CV lists July 2001.',
  },
  {
    id: 'scjp-2004', kind: 'certification', category: 'technical',
    preview: { src: '/credentials/sanitized/scjp.png', alt: 'Sanitized SCJP certificate' },
    pdf: '/credentials/sanitized/scjp.pdf',
    title: 'Sun Certified Programmer for Java 2 Platform 1.4', issuer: 'Sun Microsystems',
    awarded: '2004-03-15', evidenceStatus: 'Documentary evidence reviewed',
    summary: 'Java certification awarded on 15 March 2004.',
  },
  {
    id: 'gates-endorsement', kind: 'employment-endorsement', category: 'technical',
    preview: { src: '/credentials/sanitized/gates.png', alt: 'Sanitized GATES letter' },
    pdf: '/credentials/sanitized/gates.pdf',
    title: 'Enterprise Java Developer & IBM WebSphere Instructor', issuer: 'GATES', careerId: 'gates',
    evidenceStatus: 'Documentary evidence reviewed',
    summary: 'The letter confirms development and instruction responsibilities and endorses teamwork and leadership.',
  },
  {
    id: 'intercom-endorsement', kind: 'employment-endorsement', category: 'technical',
    preview: { src: '/credentials/sanitized/intercom.png', alt: 'Sanitized Intercom letter' },
    pdf: '/credentials/sanitized/intercom.pdf',
    title: 'Senior Enterprise Java Developer', issuer: 'Intercom Enterprises', careerId: 'intercom',
    evidenceStatus: 'Documentary evidence reviewed',
    summary: 'The letter recognizes technical contribution, commitment and professional conduct.',
  },
  {
    id: 'beshara-experience', kind: 'employment-endorsement', category: 'international',
    preview: { src: '/credentials/sanitized/beshara.png', alt: 'Sanitized Beshara letter' },
    pdf: '/credentials/sanitized/beshara.pdf',
    title: 'Senior Java Developer', issuer: 'Beshara Group', careerId: 'beshara',
    evidenceStatus: 'Documentary evidence reviewed',
    summary: 'The certificate supports the Kuwait role. Its dates differ from the CV, as recorded in the career entry.',
  },
  {
    id: 'informatique-experience', kind: 'employment-endorsement', category: 'international',
    title: 'Senior Java & IBM WebSphere Consultant', issuer: 'Informatique', careerId: 'informatique',
    evidenceStatus: 'CV record; supporting document pending',
    summary: 'The CV records a Qatar engagement. A supporting letter has yet to be reviewed.',
  },
  {
    id: 'raqmiyat-experience', kind: 'employment-endorsement', category: 'international',
    preview: { src: '/credentials/sanitized/raqmiyat.png', alt: 'Sanitized Raqmiyat letter' },
    pdf: '/credentials/sanitized/raqmiyat.pdf',
    title: 'Enterprise Java & Government Digital Transformation', issuer: 'Raqmiyat', careerId: 'raqmiyat',
    evidenceStatus: 'Documentary evidence reviewed',
    summary: 'English summary of the Arabic letter. Raqmiyat confirms employment from 23 November 2013 to 13 August 2018 in enterprise Java and government digital transformation. Personal identifiers are redacted. The ELM relationship is documented in the CV.',
  },
  {
    id: 'ntg-experience', kind: 'employment-endorsement', category: 'international',
    preview: { src: '/credentials/sanitized/ntg.png', alt: 'Sanitized NTG Clarity letter' },
    pdf: '/credentials/sanitized/ntg.pdf',
    title: 'Java Architect', issuer: 'NTG Clarity', careerId: 'ntg-iotsquared',
    evidenceStatus: 'Documentary evidence reviewed',
    summary: 'English summary of the Arabic letter. NTG Clarity confirms the Java Architect role at its Saudi branch from 25 December 2022 to 24 December 2023. Personal identifiers are redacted. The IoTSquared relationship is documented in the CV.',
  },
] as const satisfies readonly Credential[];
