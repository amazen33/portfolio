export interface DomainEntry {
  domain: string;
  technologies: readonly string[];
  application: string;
  projects: readonly { label: string; href: string }[];
  careerId: string;
  credentialId?: string;
}

export const domains = [
  {
    domain: 'Cloud & platform architecture', technologies: ['Kubernetes', 'AWS', 'Terraform'],
    application: 'Private cloud interfaces, platform boundaries and migration decisions.',
    projects: [{ label: 'Twinfra', href: '/work/twinfra' }], careerId: 'independent-2026',
  },
  {
    domain: 'AI integration & governance', technologies: ['RAG', 'Kafka', 'Java'],
    application: 'Retrieval, event streaming and governed AI integrations.',
    projects: [{ label: 'Streaming RAG', href: '/work/streaming-rag' }, { label: 'PSAF', href: '/writing/psaf' }],
    careerId: 'independent-2026',
  },
  {
    domain: 'Enterprise IoT', technologies: ['Java', 'Spring Boot', 'PostgreSQL'],
    application: 'Tenant boundaries, service integration and authoritative domain operations.',
    projects: [{ label: 'IOT-EE', href: '/work/iot-ee' }], careerId: 'ntg-iotsquared', credentialId: 'ntg-experience',
  },
  {
    domain: 'Resilience & security', technologies: ['OpenTelemetry', 'Spring Boot', 'PostgreSQL'],
    application: 'Failure-mode modeling and future controlled recovery experiments.',
    projects: [{ label: 'ChaosAI', href: 'https://chaos.amazen33.dev/' }, { label: 'PSAF', href: '/writing/psaf' }],
    careerId: 'ntg-telecom',
  },
  {
    domain: 'Enterprise modernization', technologies: ['Java', 'IBM WebSphere', 'IBM MQ'],
    application: 'Enterprise Java migration, integration and technical instruction.',
    projects: [{ label: 'PSAF', href: '/writing/psaf' }], careerId: 'gates', credentialId: 'gates-endorsement',
  },
] as const satisfies readonly DomainEntry[];
