import { featuredSystems } from './featuredSystems';

export const paletteColors = {
  gold: { accent: 'F59E0B', soft: 'FDE68A', end: 'B45309' },
  sky: { accent: '38BDF8', soft: 'BAE6FD', end: '0369A1' },
  emerald: { accent: '34D399', soft: 'A7F3D0', end: '047857' },
  ivory: { accent: '0F294A', soft: 'E2E8F0', end: '1B3156' },
} as const;

export function generateGithubReadme(palette: keyof typeof paletteColors = 'gold'): string {
  const colors = paletteColors[palette];
  const banner = new URL('https://capsule-render.vercel.app/api');
  banner.search = new URLSearchParams({
    type: 'waving', color: `0:071124,50:0F294A,100:${colors.end}`, height: '230',
    text: 'Ahmed Mazen', fontColor: 'F8FAFC', fontSize: '48',
    desc: 'Principal Solution Architect · Sovereign Cloud, Modernisation & Applied AI',
    descColor: colors.soft, descSize: '16',
  }).toString();
  const badge = (message: string) => `![${message}](https://img.shields.io/badge/${encodeURIComponent(message).replaceAll('-', '--')}-${colors.accent}?style=flat&labelColor=071124&color=${colors.accent})`;
  const systems = featuredSystems.map(system =>
    `| [${system.name}](${system.href.startsWith('/') ? 'https://amazen33.dev' + system.href : system.href}) | ${system.summary} | ${system.status} |`
  ).join('\n');
  return `![Ahmed Mazen](${banner.href})

[Portfolio](https://amazen33.dev/) · [ChaosAI Lab](https://chaos.amazen33.dev/) · [LinkedIn](https://www.linkedin.com/in/amazen33) · [Email](mailto:hello@amazen33.dev)

${badge('21+ Years Enterprise IT')}
${badge('Independent Consultant (Riyadh, KSA)')}
${badge('Home Base: Cairo, Egypt')}
${badge('Open To: GCC On-Site · Remote · Egypt')}

Principal Solution Architect and Technical Team Lead, working as an **Independent Consultant in Riyadh, KSA and Remote International**. Founder of **Twinfra**.

I connect architecture decisions with application modernisation, sovereign cloud, security governance and applied AI. My track record spans **4 Regional Markets — Egypt, Saudi Arabia, Kuwait and Qatar**.

My career pivot began as an Account Specialist in December 2001. SCJP Java 2 Platform 1.4 followed on 15 March 2004, then enterprise Java development and IBM WebSphere instruction at GATES in August 2004 — month 32 of that pivot.

\`\`\`yaml
role: Principal Solution Architect — Independent Consultant
home_base: Cairo, Egypt
current_practice: Riyadh, Saudi Arabia and Remote International
architecture: [TOGAF ADM, C4 L1-L3, DDD, Zero Trust, PCI DSS 4.0, PSAF]
engineering: [Java 21 LTS, Spring Boot 3+, Jakarta EE 11, Quarkus, Python, Rust, Go, TypeScript]
platform: [AWS VPC Lattice, Kubernetes, Kafka]
ai_and_workflow: [TensorFlow, Spring AI, RAG, Apache Ignite, Flowable, Apache Airflow]
\`\`\`

### Experience

| Period | Practice and organization | Market |
| --- | --- | --- |
| 2026–present | Independent Consultant · Principal Cloud & Enterprise Architect | Riyadh and Remote International |
| 2024–2025 | NTG Clarity · Telecom and distributed architecture | Saudi Arabia / Egypt |
| 2022–2023 | NTG Clarity · IoTSquared enterprise IoT engagement | Riyadh |
| 2020–2021 | Independent Consultant · IT-Blocks application modernisation | Cairo |
| 2013–2018 | Raqmiyat / ELM · Government integration | Riyadh |
| 2008–2011 | Informatique-eg · Enterprise platforms | Doha |
| 2007 | Beshara Group · Enterprise application delivery | Sharq |
| 2006–2007 | Intercom · Banking middleware and ISO 8583 | Cairo |
| 2004–2005 | GATES · Enterprise Java development and IBM instruction | Giza |

[Career dates, documentary evidence and reconciliation notes](https://amazen33.dev/credentials)

### Featured systems

| System | Focus | Current scope |
| --- | --- | --- |
${systems}

[K8s Playbook](https://github.com/amazen33/k8s-playbook) · [Hexagonal Architecture Lab](https://github.com/amazen33/hexagonal-architecture-lab)

### Independent advisory and engineering

Architecture advisory, architecture and security audits, AI integration prototypes, modernization sprints and controlled resilience validation.

Engagements use defined scope, approved access, decision records, acceptance evidence and NDA governance. Private agreements and commercial details remain confidential.

[Discuss an engagement](https://amazen33.dev/contact)

![Activity](https://github-readme-activity-graph.vercel.app/graph?username=amazen33&bg_color=071124&color=F8FAFC&line=${colors.accent}&point=${colors.soft}&area=true&hide_border=true)

![Decisions first. Evidence always.](https://capsule-render.vercel.app/api?type=waving&section=footer&height=120&color=0:${colors.end},50:0F294A,100:071124&text=Decisions%20first.%20Evidence%20always.&fontSize=20&fontColor=F8FAFC)
`;
}
