import { credentials, type EvidenceStatus } from './credentials';

export interface CareerRecord {
  id: string;
  section: 'work' | 'earlier';
  name: string;
  position: string;
  summary: string;
  location: string;
  startDate: string;
  endDate?: string;
  highlights?: readonly string[];
  dateNote?: string;
  clients?: readonly { name: string; evidenceStatus: EvidenceStatus }[];
  relationship?: string;
}

// Dates and role details are maintained here. Credentials link through careerId.
export const career = [
  {
    "id": "independent-riyadh",
    "relationship": "Independent practice · Remote advisory. Current client identity is not disclosed.",
    "section": "work",
    "name": "Independent Consultant",
    "position": "Principal Solution Architect · Remote advisory",
    "summary": "Independent architecture advisory · Java 21, cloud, platform engineering, cybersecurity and applied AI",
    "location": "Remote",
    "startDate": "2026-11",
    "highlights": [
      "Lead end-to-end enterprise architecture across Java/Spring, microservices, APIs and modern web applications.",
      "Define application, data, process and infrastructure designs using TOGAF and C4 (L2/L3), including AWS, networking and capacity planning.",
      "Govern architecture, security and the SDLC, guide cross-functional delivery, and integrate AI/ML capabilities for analytics and automation."
    ]
  },
  {
    "id": "independent-2026",
    "relationship": "Selected independent consulting engagement; client unnamed. This engagement sits within the independent practice rather than identifying a separate employer.",
    "section": "work",
    "name": "Independent Consultant",
    "position": "Principal Cloud & Enterprise Architect",
    "summary": "Selected client: IoT platform modernisation, cloud networking, fintech integration and security · Remote International",
    "location": "Remote",
    "startDate": "2026-02",
        "highlights": [
      "Platform modernisation and cloud networking: modernised an IoT platform as AWS cloud-native microservices, defining service connectivity with VPC, VPC Lattice, PrivateLink, NLB/ALB and WAF, with Istio mTLS and SPIFFE/SPIRE workload identity.",
      "Fintech billing and payment architecture: designed Stripe Billing and Payments API integrations for usage-based billing, pay-as-you-go pricing, automated payment processing and subscription lifecycle management across international markets.",
      "Event-driven payment platforms: architected Kafka payment-streaming pipelines using MirrorMaker 2 and Schema Registry for transaction monitoring, fraud detection, anomaly identification and predictive risk scoring.",
      "Enterprise architecture and security governance: applied TOGAF ADM, C4 and PCI DSS 4.0; defined cardholder data environment (CDE) boundaries, policy as code and secrets-management controls using OPA, Kyverno and OpenBao.",
      "Delivery, resilience and observability: established GitOps and CI/CD with GitHub Actions, GitLab CI, Argo CD and Argo Rollouts, with SBOM and vulnerability assessment; designed multi-region disaster recovery, Kubernetes backup and observability using Velero and OpenTelemetry.",
      "Frontend engineering: developed and integrated Angular and React web interfaces for platform workflows, connecting front-end components with cloud-native services and APIs."
    ]
  },
  {
    "id": "ntg-telecom",
    "section": "work",
    "name": "NTG Clarity",
    "position": "Java Architect / Java Technical Lead",
    "summary": "Telecom platforms and distributed systems",
    "location": "KSA / Egypt",
    "startDate": "2024-01",
    "endDate": "2025-12",
    "highlights": [
      "Architected a distributed, multi-tier SNMP network-management and polling platform, defining telemetry collection and aggregation flows to support near-real-time fault detection across carrier networks.",
      "Defined platform availability, scalability and business-continuity standards for services processing millions of network transactions per day, including service-level objectives and resilience requirements."
    ]
  },
  {
    "id": "ntg-iotsquared",
    "relationship": "Employer record: NTG Clarity. The IoTSquared assignment is described in the CV; the reviewed NTG letter supports the Java Architect role and dates, not the client assignment.",
    "section": "work",
    "name": "NTG Clarity",
    "position": "Java Architect",
    "summary": "IoT Squared engagement · Enterprise IoT and RTLS platforms",
    "location": "Riyadh, KSA",
    "startDate": "2022-12-25",
    "endDate": "2023-12-24",
    "highlights": [
      "Architected multi-tenant IoT and real-time location system (RTLS) platforms for Saudi government entities, including SADIA, using ThingsBoard, Spring Boot and Cassandra, with real-time Spark and PostgreSQL analytics.",
      "Led API governance, edge security and full-stack development using Apache APISIX, Alibaba Cloud, React and Node.js to deliver scalable IoT analytics dashboards."
    ],
    "clients": [
      {
        "name": "IoTSquared",
        "evidenceStatus": "CV record; supporting document pending"
      }
    ]
  },
  {
    "id": "it-blocks",
    "section": "work",
    "name": "Independent consultant (selected client: IT-Blocks)",
    "position": "Java Enterprise Application Modernisation",
    "summary": "Education-sector Java EE / JSF modernisation and IBM enterprise platforms",
    "location": "Cairo, Egypt",
    "startDate": "2020-06",
    "endDate": "2021-12",
    "highlights": [
      "Education platform modernisation: modernised a legacy Java EE / JSF educational system, working hands-on with IBM WebSphere Application Server, IBM Db2 and IBM MQ alongside its server-side presentation and Java application layers.",
      "Enterprise application modernisation: focused on maintainability and incremental evolution of the existing platform while preserving established application behaviour and business workflows."
    ]
  },
  {
    "id": "raqmiyat",
    "relationship": "Employer record: Raqmiyat. The ELM assignment is described in the CV; the reviewed Raqmiyat letter supports the employer record and dates, not direct employment by ELM.",
    "section": "work",
    "name": "Raqmiyat",
    "position": "Application Modernisation · Senior Technical Consultant",
    "summary": "ELM engagement · Government integration and national digital services",
    "dateNote": "The reviewed letter covers 23 November 2013–13 August 2018. The updated CV records March 2013–December 2018.",
    "location": "Riyadh, KSA",
    "startDate": "2013-11-23",
    "endDate": "2018-08-13",
    "highlights": [
      "Government integration gateways: engineered gateways for Jawazat (General Directorate of Passports) and Mooroor (General Directorate of Traffic; TAMM, Bashir), supporting border-control and travel-authorisation processes, visa services, Saher automated traffic monitoring, vehicle registration and licensing.",
      "Designed backend services and Enterprise Service Bus (ESB) workflows for Muqeem and residency-related digital services, supporting visa, Iqama and workforce-management transactions.",
      "Developed mission-critical enterprise integration services connecting national databases through the National Information Center (NIC), enabling secure identity verification and high-concurrency data exchange across government entities.",
      "Full-stack delivery and ways of working: contributed to government application interfaces using Angular and Java/Spring services, collaborating with cross-functional teams through Agile/Scrum practices."
    ],
    "clients": [
      {
        "name": "ELM",
        "evidenceStatus": "CV record; supporting document pending"
      }
    ]
  },
  {
    "id": "siliconexpert",
    "section": "earlier",
    "name": "SiliconExpert",
    "position": "Senior Technical Engineer",
    "location": "Cairo, Egypt",
    "summary": "Java backend solutions for electronic-component data validation, business rules and BOM analysis.",
    "startDate": "2011-07",
    "endDate": "2013-02"
  },
  {
    "id": "informatique",
    "section": "earlier",
    "name": "Informatique-eg",
    "position": "Application Modernisation · Senior Java & IBM WebSphere Consultant",
    "location": "Doha, Qatar",
    "summary": "A BPM/MVC and IBM FileNet-based application platform on Oracle ADF for the Qatar Ministry of Defense.",
    "startDate": "2008-04",
    "endDate": "2011-05"
  },
  {
    "id": "beshara",
    "section": "earlier",
    "name": "Beshara Group",
    "position": "Senior Java Developer",
    "location": "Sharq, Kuwait",
    "summary": "An Oracle-based enterprise BPM solution (Oracle ADF, Oracle Database, Java / Jakarta EE) for Kuwait's Ministry of Social Affairs: application components, business workflows and data-access integration.",
    "startDate": "2007-02-01",
    "endDate": "2007-10-31",
    "dateNote": "The certificate covers 1 February–31 October 2007. The CV records February 2007–March 2008 and the title Senior Enterprise Java Consultant. The difference remains unresolved."
  },
  {
    "id": "intercom",
    "section": "earlier",
    "name": "Intercom Enterprises",
    "position": "Application Modernisation · Senior Enterprise Java Developer",
    "location": "Cairo, Egypt",
    "summary": "ISO 8583 banking middleware and internal transaction-monitoring tools, using IBM MQ for asynchronous message queuing and payment-message processing.",
    "startDate": "2006-04-09",
    "endDate": "2007-01-22"
  },
  {
    "id": "gates",
    "section": "earlier",
    "name": "GATES",
    "position": "Application Modernisation · Enterprise Java Developer & IBM WebSphere Instructor",
    "location": "Cairo, Egypt",
    "summary": "Enterprise Java development and IBM WebSphere technical training.",
    "startDate": "2004-08",
    "endDate": "2005-10"
  },
  {
    "id": "ezz-trade",
    "section": "earlier",
    "name": "EZZ Trade",
    "position": "Account Specialist",
    "location": "Cairo, Egypt",
    "summary": "Financial reporting and reconciliations: a foundation in commerce and accounting.",
    "startDate": "2001-12",
    "endDate": "2003-12"
  }
] as const satisfies readonly CareerRecord[];

export const originStory = {
  summary: 'From Account Specialist to SCJP certification and IBM WebSphere instruction in under three years.',
  milestones: [
    { kind: 'credential', id: 'commerce-accounting' },
    { kind: 'credential', id: 'scjp-2004' },
    { kind: 'career', id: 'gates' },
  ],
  timingNote: 'The pivot starts with the December 2001 accounting role. SCJP followed in March 2004 (month 27), and GATES instruction in August 2004 (month 32). The degree predates this career pivot.',
} as const;

export const internationalTrackRecord = career
  .filter(record => ['beshara', 'informatique', 'raqmiyat', 'ntg-iotsquared', 'ntg-telecom'].includes(record.id))
  .map(record => ({
    ...record,
    credentials: credentials.filter(credential => 'careerId' in credential && credential.careerId === record.id),
  }));
