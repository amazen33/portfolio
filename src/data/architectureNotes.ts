// Adapted from portfolio-v2 b7dba964876e9911808ce6bc48bf557ca1f240a1; PSAF remains the separately maintained v0.5 article.
export interface ArchitectureNote { id:string; index:string; topic:string; readTime:string; publishedLabel:string; title:string; excerpt:string; keyTakeaways:string[]; sections:{heading:string;body:string}[]; relatedCaseStudyId?:string; }
export const architectureNotes = [
  {
    "id": "jakarta-ee-spring-modernisation",
    "index": "02",
    "topic": "Java Modernisation",
    "readTime": "1 min read",
    "publishedLabel": "Architecture note · 10 December 2026",
    "title": "Strangling Legacy WebSphere & JSF Monoliths into Spring Boot 3 & Jakarta EE 11",
    "excerpt": "Lessons from 21+ years moving enterprise education, banking, and government systems off tightly coupled legacy containers without risky big-bang rewrites.",
    "keyTakeaways": [
      "Keep domain invariants and database transactions boring and intact while slicing external channels behind an API gateway or anti-corruption layer.",
      "Migrate javax.* namespaces cleanly toward jakarta.* (Jakarta EE 10/11) or cloud-native Spring Boot 3+ Virtual Threads based on team operational maturity.",
      "Replace proprietary application-server JMS/XA quirks gradually using contract-tested asynchronous event boundaries."
    ],
    "sections": [
      {
        "heading": "Respecting battle-tested business rules",
        "body": "Legacy WebSphere, Db2 and Oracle workflows encode business and regulatory edge cases. Preserve transaction invariants and test external contracts while extracting services behind a gateway or anti-corruption boundary. A migration plan must define rollback and reconciliation; a new framework alone does not establish zero-downtime delivery."
      },
      {
        "heading": "Modernising without hype",
        "body": "In 2026, hiring managers and CTOs do not look for legacy container operators—they need Principal Architects who understand both how legacy enterprise middleware fails and how to land services safely on Java 21 LTS, Spring Boot 3+, Jakarta EE 11, containers, and managed Kubernetes."
      }
    ],
    "relatedCaseStudyId": "iot-ee"
  },
  {
    "id": "hexagonal-anti-corruption-iot",
    "index": "03",
    "topic": "Architecture",
    "readTime": "1 min read",
    "publishedLabel": "Architecture note · 10 December 2026",
    "title": "Keeping Open-Core Engines Replaceable: Hexagonal Boundaries Around ThingsBoard & RTLS",
    "excerpt": "How an explicit ports-and-adapters boundary paired with PostgreSQL Row-Level Security protects enterprise IoT platforms from open-core licensing and upgrade lock-in.",
    "keyTakeaways": [
      "Never let vendor entity IDs, rule-chain dialects, or transport schemas leak into core business domain services.",
      "Pair database-level PostgreSQL Row-Level Security (RLS) with gateway tenant enforcement for defense in depth.",
      "Build repeatable telemetry and rule-chain migration tooling early so upgrades remain routine."
    ],
    "sections": [
      {
        "heading": "When fast acceleration turns into lock-in",
        "body": "Open-core IoT brokers accelerate day-one telemetry ingestion. Yet when national RTLS or multi-tenant industrial workloads scale, teams quickly hit walls around custom rule-chain versioning, billing isolation, or schema migrations."
      },
      {
        "heading": "The IOT-EE / EdgePulse pattern",
        "body": "Place domain APIs in front of ThingsBoard CE through explicit ports and adapters. Scope tenant access independently at the API and data boundaries, and validate migration parity before cutover. The repository distinguishes implemented controls from planned work; a reference diagram is not proof of effective isolation."
      }
    ],
    "relatedCaseStudyId": "iot-ee"
  },
  {
    "id": "streaming-rag-pii-saga",
    "index": "04",
    "topic": "AI / RAG",
    "readTime": "1 min read",
    "publishedLabel": "Architecture note · 10 December 2026",
    "title": "Streaming RAG: PII Boundaries & Revocation over Kafka",
    "excerpt": "Event-driven ingestion can improve freshness, but privacy and revocation require explicit admission controls, tenant authorization and independent deletion evidence.",
    "keyTakeaways": [
      "Detect and minimize sensitive data before embedding; tokenization alone does not prove that all sensitive information is absent.",
      "Carry source, tenant, authorization and correlation metadata through ingestion and retrieval.",
      "Model revocation as a stateful workflow with bounded retries, compensating deletes and independent reconciliation; block unauthorized retrieval while cleanup is pending."
    ],
    "sections": [
      {
        "heading": "The hidden hazard inside vector stores",
        "body": "Once sensitive names, national IDs, or account numbers are embedded into vector stores, retrofitting column-level access control is notoriously brittle. In regulated GCC banking and healthcare, PII prevention must happen upstream."
      },
      {
        "heading": "Event streams plus immutable audit trails",
        "body": "Kafka and Spark can carry source updates through a scoped PII boundary into object and vector storage. Treat retrieval results as untrusted data, enforce current tenant/resource authorization, and reconcile revocation effects independently. Freshness, privacy, deletion and recovery claims need measured acceptance evidence."
      }
    ],
    "relatedCaseStudyId": "streaming-rag"
  },
  {
    "id": "twinfra-sovereign-cloud",
    "index": "05",
    "topic": "Cloud",
    "readTime": "1 min read",
    "publishedLabel": "Architecture note · 10 December 2026",
    "title": "Why Twinfra Enforces MIT Clean-Room Licensing & 9 Automated CI Gates From Commit One",
    "excerpt": "Designing an AWS-compatible sovereign private cloud where legal hygiene and regression discipline sit directly inside CI.",
    "keyTakeaways": [
      "Zero copyleft dependencies enforced by automated licence scanning prevents enterprise adoption blockers before they start.",
      "Require ADRs before implementation code enters main so every API parity trade-off stays explicit.",
      "Verify across 6 prior releases in CI so local cloud parity remains boring and trustworthy."
    ],
    "sections": [
      {
        "heading": "Switching profiles instead of rewriting SDK calls",
        "body": "Enterprises operating under strict sovereign residency want developers using unmodified AWS CLI, SDKs, and CloudFormation locally—with the ability to switch to public AWS by changing a single profile."
      },
      {
        "heading": "Engineering trust via constraints",
        "body": "From the first commit, Twinfra documented ADRs upfront and wired 9 automated CI gates across 6 prior releases plus zero-copyleft checks. Those receipts prove rigor far louder than marketing adjectives."
      }
    ],
    "relatedCaseStudyId": "twinfra"
  },
  {
    "id": "national-gateways-and-telemetry",
    "index": "06",
    "topic": "Distributed Data",
    "readTime": "1 min read",
    "publishedLabel": "Architecture note · 10 December 2026",
    "title": "Designing Bounded Fault Isolation Across National ESB Gateways & Telecom SNMP Rings",
    "excerpt": "Architecture patterns for isolating slow dependencies across government integration gateways and distributed telecom polling.",
    "keyTakeaways": [
      "Keep sub-second identity lookups strictly isolated on separate thread pools and queues from heavy batch licensing workflows.",
      "Use partitioned distributed pollers with adaptive backoff so carrier link-flap storms never starve healthy regions.",
      "Always back latency targets with strict timeout budgets and idempotency keys at external agency boundaries."
    ],
    "sections": [
      {
        "heading": "High concurrency means planning for downstream slowness",
        "body": "In nationwide integrations across Jawazat, Mooroor, Muqeem, and NIC—as well as carrier SNMP telemetry—a single slow upstream node will exhaust shared threads in seconds unless bulkheads, idempotency, and priority queues isolate blast radius."
      },
      {
        "heading": "Traceable state transitions",
        "body": "Every asynchronous message and compensating transaction needs explicit state transitions, correlation IDs, bounded retries and independently reconciled outcomes. Preserve enough evidence to distinguish a lost response from an uncommitted operation."
      }
    ],
    "relatedCaseStudyId": "nic-gateways-enterprise"
  }
] satisfies ArchitectureNote[];
