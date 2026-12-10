import { caseStudies } from './caseStudies';
import { featuredSystems } from './featuredSystems';

export const curatedCaseIds = new Set(['twinfra', 'streaming-rag', 'iot-ee']);
export const additionalCaseStudies = caseStudies.filter(item => !curatedCaseIds.has(item.id));
export function caseStudyPath(id: string): string {
  if (!caseStudies.some(item => item.id === id)) throw new Error(`Unknown case study: ${id}`);
  return `/work/${id}`;
}
export const caseStudyCareers: Record<string, string> = {
  'nic-gateways-enterprise': 'raqmiyat', 'telecom-snmp-enterprise': 'ntg-telecom',
  'rtls-sdaia-enterprise': 'ntg-iotsquared', 'fintech-pci-enterprise': 'independent-2026',
};
const publicDiagrams = Object.fromEntries(featuredSystems.map(item => [item.id, item.diagram]));
const enterpriseDiagrams: Record<string, string> = {
  'nic-gateways-enterprise': 'flowchart LR\n P[Service channels] --> G[Integration gateway]\n G --> B[Schema and policy boundary]\n B --> N[Agency verification]\n G --> A[Correlated audit]',
  'telecom-snmp-enterprise': 'flowchart LR\n N[Network elements] --> C[Partitioned collectors]\n C --> Q[Bounded event queues]\n Q --> F[Fault correlation]\n Q --> O[Operational evidence]',
  'rtls-sdaia-enterprise': 'flowchart LR\n E[Edge sensors] --> G[API and tenant boundary]\n G --> I[IoT ingestion]\n I --> T[Time-series processing]\n I --> M[Tenant metadata]',
  'fintech-pci-enterprise': 'flowchart LR\n W[Workload identity] --> P[Policy boundary]\n P --> B[Billing service]\n B --> T[Payment provider]\n B --> E[Events and reconciliation]',
};
export function caseStudyDiagram(id: string): string {
  const diagram = publicDiagrams[id] ?? enterpriseDiagrams[id];
  if (!diagram) throw new Error(`Missing case study diagram: ${id}`);
  return diagram;
}
