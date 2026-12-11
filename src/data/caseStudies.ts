// Adapted from the owner-supplied portfolio-v2; maturity and evidence claims reconciled with this site.
import { twinfra } from './twinfra';
export const caseStudySource = {
  "repository": "https://github.com/amazen33/portfolio-v2",
  "commit": "b7dba964876e9911808ce6bc48bf557ca1f240a1",
  "imported": "2026-12-10"
} as const;
export interface CaseStudy { id:string; index:string; evidenceCategory:'enterprise'|'product'; evidenceLabel:string; kicker:string; title:string; status:string; summary:string; businessContext:string; myRole:string; architecture:string; architectureProblem:string; decisionsAndControls:string[]; security:string; resilience:string; performanceAndCost:string; evidence:string; accessibleDiagramSummary:string; stack:string[]; repoUrl?:string; liveUrl?:string; diagramType:string; }
export const caseStudies = [
  {
    "id": "twinfra",
    "index": "01",
    "evidenceCategory": "product",
    "evidenceLabel": "Independent Product · Open Source",
    "kicker": "Private-cloud development · Planned AWS compatibility",
    "title": "Twinfra",
    "status": twinfra.status,
    "summary": twinfra.summary,
    "businessContext": "Regulated GCC government and financial workloads often need AWS developer ergonomics while keeping sensitive payloads, local integration tests, and sovereign DR drills strictly inside on-premise network boundaries.",
    "myRole": "Founder & Product Lead — authored core architecture, ADR governance model, clean-licence CI policy, and compatibility gateway design.",
    "architecture": "The target architecture proposes a regional AWS-compatible gateway over Kubernetes-native services. Endpoint switching, API parity and unchanged client workflows remain planned and require operation-level conformance evidence.",
    "architectureProblem": "Retain familiar cloud workflows while making residency, licence constraints and operational boundaries explicit; compatibility must be demonstrated rather than inferred from the component stack.",
    "decisionsAndControls": [
      "Record architecture choices and licence admission policy in ADRs.",
      "Require versioned operation-level comparisons before claiming AWS compatibility.",
      "Distinguish real infrastructure handlers from emulated or unsupported operations."
    ],
    "security": "Identity, least privilege, isolated non-production credentials and dependency admission are design requirements; service-level authorization and isolation still require validation.",
    "resilience": "Single-node development does not establish regional resilience. Partner regions, replication and failover are target capabilities with measured RTO/RPO and reconciliation still required.",
    "performanceAndCost": "Local infrastructure may reduce dependence on public-cloud development environments; no measured cost, throughput or latency improvement is claimed here.",
    "evidence": "The repository and ADRs describe the implementation and roadmap. This portfolio reports a development environment, not an AWS conformance result or independently measured production outcome.",
    "accessibleDiagramSummary": "Target topology for a planned AWS-compatible gateway, identity controls and infrastructure handlers; the diagram is not evidence of API parity or regional recovery.",
    "stack": [
      "Python",
      "AWS SDK / CLI Compatibility",
      "CloudFormation",
      "Clean-Licence CI"
    ],
    "repoUrl": "https://github.com/amazen33/twinfra",
    "diagramType": "twinfra"
  },
  {
    "id": "streaming-rag",
    "index": "02",
    "evidenceCategory": "product",
    "evidenceLabel": "Reference Architecture",
    "kicker": "Reference Architecture · Real-Time AI Security",
    "title": "Hybrid Streaming RAG Mesh",
    "status": "Reference implementation · see repository validation status",
    "summary": "Reference architecture for streaming retrieval-augmented generation, with Kafka/Spark ingestion, a PII boundary, object storage, correlated audit and compensating revocation workflows.",
    "businessContext": "Enterprises adopting RAG over operational databases cannot afford stale nightly batch indexes or unredacted personal data leaking into shared vector embeddings.",
    "myRole": "Lead Architect & Author — designed streaming ingestion topology, PII vault boundary, correlation IDs, and revocation Saga.",
    "architecture": "Kafka and Spark stream source mutations through an inline PII tokenization barrier and MinIO object store before writing chunked vectors.",
    "architectureProblem": "Batch-indexed enterprise RAG pipelines leak stale or unredacted PII into LLM prompts and lack deterministic rollback when source permissions or regulatory retention policies change in real time.",
    "decisionsAndControls": [
      "Inline PII tokenization and redaction before embeddings ever reach vector storage.",
      "Event-driven ingestion over Apache Kafka & Spark with MinIO object boundary.",
      "Immutable audit receipts and Saga-style compensating workflows on document revocation."
    ],
    "security": "Minimize sensitive content before embedding, enforce current retrieval authorization, and validate tool/RAG outputs before context admission. Tokenization alone is not proof that all sensitive data has been removed.",
    "resilience": "Dead-letter handling plus Saga compensating deletes purge revoked or corrected source documents downstream deterministically.",
    "performanceAndCost": "Incremental event-triggered indexing avoids expensive full-corpus re-embedding runs on minor enterprise updates.",
    "evidence": "Published reference codebase and architecture spec at github.com/amazen33/omni-stream-RAG-mesh.",
    "accessibleDiagramSummary": "Flow diagram moving left-to-right from Kafka/Spark Event Stream through PII Tokenizer and Audit Vault into Vector RAG with Saga Rollback.",
    "stack": [
      "Python",
      "Apache Kafka",
      "Apache Spark",
      "MinIO",
      "Vector RAG",
      "PII Vault"
    ],
    "repoUrl": "https://github.com/amazen33/omni-stream-RAG-mesh",
    "diagramType": "rag-mesh"
  },
  {
    "id": "chaos-ai",
    "index": "03",
    "evidenceCategory": "product",
    "evidenceLabel": "Interactive Lab · Live",
    "kicker": "Interactive Resilience Lab · Distributed AI",
    "title": "ChaosAI Architecture Lab",
    "status": "Interactive failure-mode modeling prototype · no runtime fault injection",
    "summary": "Interactive browser modeling of 35 enterprise AI failure scenarios across five domains, including agent/MCP adversarial hypotheses and two independent confidential AI protection flows.",
    "businessContext": "Executive stakeholders and platform teams often underestimate how model latency brownouts or policy-service outages cascade into unsafe agent behavior.",
    "myRole": "Creator and architect — defined the topology, scenario projections, governance invariants and browser inspector.",
    "architecture": "A deterministic browser model projects expected impacts across six architecture planes. It executes no infrastructure failures and collects no runtime telemetry.",
    "architectureProblem": "Enterprise AI demos succeed on happy paths yet fail unpredictably under model timeouts, token-budget exhaustion, or unauthorized tool calls unless circuit breakers and fail-closed policies are designed upfront.",
    "decisionsAndControls": [
      "Model identity-bound authorization, exact action-bound approval, tool-output validation and continuous authorization/audit.",
      "Keep inference, harness, enterprise services and cross-cutting governance separate.",
      "Separate service recovery from independent business and security invariant verification."
    ],
    "security": "Models fail-closed agent authorization so degraded policy checks block privileged tool calls instead of failing open.",
    "resilience": "Projects expected blast radius, containment and recovery hypotheses. The first measured experiment remains a scoped Spring Boot/PostgreSQL write path using Toxiproxy and OpenTelemetry.",
    "performanceAndCost": "Illustrative values define future experiment targets; the browser model measures no throughput, token cost, latency or recovery.",
    "evidence": "Live browser simulation at chaos.amazen33.dev and source repo at github.com/amazen33/enterprise-ai-chaos-engineering.",
    "accessibleDiagramSummary": "Agent harness, inference, governance and enterprise service boundaries with modeled dependency failures; not a deployed fault injector.",
    "stack": [
      "TypeScript",
      "Resilience Engineering",
      "Fail-Closed AuthZ",
      "Distributed AI"
    ],
    "repoUrl": "https://github.com/amazen33/enterprise-ai-chaos-engineering",
    "liveUrl": "https://chaos.amazen33.dev/",
    "diagramType": "chaos-ai"
  },
  {
    "id": "iot-ee",
    "index": "04",
    "evidenceCategory": "product",
    "evidenceLabel": "Reference Platform · Verified Locally",
    "kicker": "Multi-Tenant Enterprise IoT Platform",
    "title": "IOT-EE & EdgePulse",
    "status": "Local engineering project · see repository validation status",
    "summary": "Enterprise IoT platform on Spring Boot placing ThingsBoard CE behind a clean hexagonal anti-corruption boundary, paired with an automated Migration Manager for rule chains and device telemetry.",
    "businessContext": "Organizations building on open-core IoT engines face severe vendor/engine lock-in when tenant isolation, PostgreSQL row-level security, and custom telemetry rules scale.",
    "myRole": "Platform Architect — designed hexagonal port boundaries, PostgreSQL RLS strategy, and evidence-backed cutover tooling.",
    "architecture": "Core Spring Boot 3 domain services communicate strictly through hexagonal ports to an isolated ThingsBoard CE adapter and Migration Manager.",
    "architectureProblem": "Tight coupling to open-core IoT engines traps enterprises when scaling multi-tenant government RTLS workloads or evolving custom rule-chain lifecycles.",
    "decisionsAndControls": [
      "Hexagonal ports-and-adapters boundary isolating core domain services from ThingsBoard CE.",
      "PostgreSQL row-level security (RLS) & tenant isolation enforced cleanly across multi-tenant telemetry.",
      "Automated Migration Manager porting rule chains, device profiles, and evidence-backed cutover checks."
    ],
    "security": "Enforces tenant boundaries at both API gateway and PostgreSQL row-level security layers without trusting upstream UI widgets.",
    "resilience": "Anti-corruption layer allows replacing or upgrading underlying IoT engine versions without breaking domain API contracts.",
    "performanceAndCost": "Separates hot telemetry ingestion paths from multi-tenant administrative workflows while validating parity locally before cutover.",
    "evidence": "Implemented and verified locally with full codebase at github.com/amazen33/EdgePulse.",
    "accessibleDiagramSummary": "Hexagonal architecture diagram showing Spring Boot Hexagonal Port decoupled from ThingsBoard CE and an automated Migration Manager.",
    "stack": [
      "Java 21",
      "Spring Boot 3",
      "ThingsBoard CE",
      "Hexagonal Architecture",
      "PostgreSQL RLS"
    ],
    "repoUrl": "https://github.com/amazen33/EdgePulse",
    "diagramType": "iot-ee"
  },
  {
    "id": "psaf",
    "index": "05",
    "evidenceCategory": "product",
    "evidenceLabel": "Security Research · Spec",
    "kicker": "Security Governance · Framework Specification",
    "title": "Product Security Architecture Framework (PSAF)",
    "status": "PSAF v0.5 · architecture and assurance proposal",
    "summary": "A proposed product security lifecycle linking architecture decisions, control ownership, evidence and independent verification, including agentic AI, financial decision integrity and cryptographic migration.",
    "businessContext": "Regulated engineering teams waste weeks cross-mapping redundant compliance controls that remain disconnected from real CI/CD build and runtime evidence.",
    "myRole": "Framework Author — consolidated multi-standard governance controls into one actionable engineering catalogue.",
    "architecture": "Seven lifecycle capabilities with cross-cutting verification. PSAF-AI-001 and AI-002 retain protected dispatch and financial integrity; AI-003–008 add proposed agent/MCP assurance profiles.",
    "architectureProblem": "Engineering teams drown in overlapping compliance checklists (NIST, ISO, OWASP, PCI DSS, SLSA) that disconnect architecture diagrams from verifiable CI/CD runtime evidence.",
    "decisionsAndControls": [
      "One unified control catalogue linking design-time threat models to dated CI/CD evidence receipts.",
      "Covers software supply chain (SBOM, SLSA), workload identity (SPIFFE/SPIRE), and AI agent guardrails.",
      "Separates static lint passes from signed live operational verification."
    ],
    "security": "Embeds zero-trust identity, signed provenance, and explicit fail-closed boundaries across every lifecycle gate.",
    "resilience": "Requires recovery hypotheses and independently reconciled business and security effects; effectiveness needs implementation evidence.",
    "performanceAndCost": "Reuse relevant evidence across applicable control mappings without implying automatic compliance or certification.",
    "evidence": "Published PSAF v0.5 proposal with explicit maturity limits, twelve agent/MCP acceptance hypotheses, and separate planned PQC experiments.",
    "accessibleDiagramSummary": "Unified governance matrix uniting NIST, ISO 27001, OWASP, SLSA, and PCI 4.0 into one lifecycle, one control catalogue, and signed CI evidence.",
    "stack": [
      "NIST / ISO / OWASP",
      "SLSA & SBOM",
      "Zero Trust",
      "PCI DSS 4.0",
      "AI Governance"
    ],
    "repoUrl": "https://github.com/amazen33/portfolio",
    "liveUrl": "https://amazen33.dev/writing/psaf",
    "diagramType": "psaf"
  },
  {
    "id": "rust-hex",
    "index": "06",
    "evidenceCategory": "product",
    "evidenceLabel": "Engineering Labs",
    "kicker": "Systems Playbooks · Rust & Clean Java",
    "title": "RAG-Rust, K8s Playbook & Hexagonal Lab",
    "status": "Architecture and engineering labs · measured results are not asserted here",
    "summary": "Focused engineering playbooks exploring low-latency retrieval pipelines in Rust, strict Java ports-and-adapters boundaries, and production Kubernetes operations.",
    "businessContext": "Principal architects retain credibility and make sharper trade-off calls when they actively benchmark systems languages and orchestration internals directly.",
    "myRole": "Author and architect — develops service boundaries, migration plans and engineering examples.",
    "architecture": "Parallel reference labs enforcing inward-only dependency rules in Java 21 alongside memory-safe retrieval pipelines in Rust and K8s GitOps manifests.",
    "architectureProblem": "Principal architects stay sharp by writing and benchmarking code directly—validating memory-safe concurrency in Rust alongside clean domain boundaries in modern Java and Kubernetes.",
    "decisionsAndControls": [
      "Memory-safe high-concurrency retrieval experimentation in Rust without GC pause jitter.",
      "Executable Java hexagonal architecture reference enforcing inward-only dependency rules.",
      "Production Kubernetes network policy, GitOps, and multi-region recovery playbooks."
    ],
    "security": "Enforces Kubernetes default-deny network policies alongside strict compile-time module visibility boundaries.",
    "resilience": "Documents deployment and recovery patterns that require validation in a scoped environment.",
    "performanceAndCost": "Evaluate runtime choice with reproducible workload benchmarks; no Rust-versus-JVM performance result is asserted here.",
    "evidence": "Open-source lab repository at github.com/amazen33/RAG-Rust.",
    "accessibleDiagramSummary": "Hexagonal Java domain core paired alongside a high-throughput Rust retrieval and Kubernetes GitOps node for predictable tail latency.",
    "stack": [
      "Rust",
      "Java 21",
      "Kubernetes",
      "Ports & Adapters",
      "GitOps"
    ],
    "repoUrl": "https://github.com/amazen33/RAG-Rust",
    "diagramType": "rust-hex"
  },
  {
    "id": "nic-gateways-enterprise",
    "index": "07",
    "evidenceCategory": "enterprise",
    "evidenceLabel": "Client & Enterprise Delivery · KSA",
    "kicker": "Government Digital Transformation · Raqmiyat / ELM · Riyadh",
    "title": "National Digital Gateways & Identity Verification",
    "status": "Career delivery narrative · operational evidence is not published",
    "summary": "Mission-critical Saudi national integration services powering Jawazat (Passports), Mooroor (Traffic: Saher, TAMM, Bashir), Muqeem residency workflows, and high-concurrency NIC verification.",
    "businessContext": "Saudi citizen and resident border, traffic, and residency portals demanded uninterrupted cross-ministry verification under heavy peak nationwide concurrency.",
    "myRole": "Senior Technical Consultant (Raqmiyat employer, embedded on ELM national programs) — designed integration services, ESB orchestration, and gateway resilience.",
    "architecture": "Enterprise Service Bus (ESB) orchestration layer brokering signed transactional requests between citizen portals, internal ministries, and the National Information Center (NIC).",
    "architectureProblem": "Integrating heterogeneous ministry registries for passports, traffic violations, and residency permits risked cascading timeouts and inconsistent state across agency boundaries.",
    "decisionsAndControls": [
      "Decoupled ministry gateways behind idempotent ESB mediation and strict schema contracts.",
      "Isolated latency-sensitive NIC identity lookups from long-running settlement and licensing workflows.",
      "Standardized transactional audit logging across Jawazat, Mooroor, and Muqeem integrations."
    ],
    "security": "Enforced mutual agency authentication, strict field-level validation, and tamper-evident audit logging for citizen/resident records.",
    "resilience": "Timeout budgets, idempotency keys, and retry isolation prevented downstream ministry slowdowns from exhausting portal thread pools.",
    "performanceAndCost": "Evaluate latency, throughput, operating cost and recovery against engagement-specific baselines; no numerical benchmark or cost reduction is claimed on this page.",
    "evidence": "The career record supports role and engagement history. Experience letters verify employer, role and dates where available; they do not independently verify the architecture, throughput, security effectiveness or delivery outcomes described here. Client-specific operational evidence remains private.",
    "accessibleDiagramSummary": "National Gateway diagram routing Jawazat, Mooroor, and Muqeem portals through an Enterprise Service Bus (ESB) to National Information Center (NIC) verification.",
    "stack": [
      "Enterprise ESB",
      "Spring Services",
      "High Concurrency",
      "Angular",
      "GovTech"
    ],
    "diagramType": "nic-gateways"
  },
  {
    "id": "telecom-snmp-enterprise",
    "index": "08",
    "evidenceCategory": "enterprise",
    "evidenceLabel": "Client & Enterprise Delivery · Telecom",
    "kicker": "Carrier Telecom · NTG Clarity · KSA & Egypt",
    "title": "Distributed Telecom Fault & SNMP Telemetry Platform",
    "status": "Career delivery narrative · operational evidence is not published",
    "summary": "High-throughput, multi-tier SNMP network-management and telemetry polling architecture delivering near-real-time fault detection across millions of daily carrier events.",
    "businessContext": "Telecom NOC operations needed faster, deterministic fault visibility across thousands of heterogeneous network elements without polling storms or dropped alerts.",
    "myRole": "Java Architect / Technical Team Lead — owned distributed polling architecture, HA/SLO standards, and engineering execution.",
    "architecture": "Tiered collector nodes partition SNMP polling workloads across carrier zones, streaming normalized fault events into correlation and alerting tiers.",
    "architectureProblem": "Centralized monolithic polling choked under millions of daily traps and metrics, delaying fault isolation and threatening carrier SLO continuity.",
    "decisionsAndControls": [
      "Distributed multi-tier Java polling workers with adaptive backoff per network zone.",
      "Separated high-volume metric ingestion from critical trap fault escalation queues.",
      "Defined business-continuity, failover, and strict operational SLO targets across regions."
    ],
    "security": "Scoped SNMP credentials and management-plane access inside segmented carrier transport networks.",
    "resilience": "Stateless worker failover and partitioned polling rings eliminate single-node bottlenecks during link flap storms.",
    "performanceAndCost": "Evaluate latency, throughput, operating cost and recovery against engagement-specific baselines; no numerical benchmark or cost reduction is claimed on this page.",
    "evidence": "The career record supports role and engagement history. Experience letters verify employer, role and dates where available; they do not independently verify the architecture, throughput, security effectiveness or delivery outcomes described here. Client-specific operational evidence remains private.",
    "accessibleDiagramSummary": "Multi-tier SNMP telemetry diagram showing partitioned Carrier Pollers streaming into Fault Correlation and High-Availability SLO monitors.",
    "stack": [
      "Distributed Java",
      "SNMP Telemetry",
      "High Availability",
      "SLOs",
      "Event Processing"
    ],
    "diagramType": "telecom-snmp"
  },
  {
    "id": "rtls-sdaia-enterprise",
    "index": "09",
    "evidenceCategory": "enterprise",
    "evidenceLabel": "Client & Enterprise Delivery · KSA",
    "kicker": "Government IoT & RTLS · NTG Clarity / IoT Squared / SDAIA · Riyadh",
    "title": "Multi-Tenant National IoT & RTLS Platform",
    "status": "Career delivery narrative · operational evidence is not published",
    "summary": "Multi-tenant IoT and Real-Time Location System (RTLS) platform built for Saudi national initiatives on ThingsBoard, Spring Boot, Cassandra, Apache Spark, PostgreSQL, and Apache APISIX.",
    "businessContext": "Government entities required isolated multi-tenant asset tracking and analytics across edge sensors with unified API governance and cloud residency.",
    "myRole": "Java Architect (Riyadh branch) — designed multi-tenant domain topology, edge API security, and analytics data pipelines.",
    "architecture": "Edge devices authenticate through Apache APISIX into Spring Boot & ThingsBoard ingestion services, branching hot time-series into Cassandra/Spark and structured metadata into PostgreSQL.",
    "architectureProblem": "Scaling multi-tenant RTLS telemetry while preventing noisy-neighbor saturation across shared Cassandra clusters and edge gateways.",
    "decisionsAndControls": [
      "Unified API governance and rate-limiting policies enforced at the Apache APISIX edge gateway.",
      "Separated polyglot storage: Cassandra + Spark for high-velocity streams, PostgreSQL for relational tenancy.",
      "Operated cleanly across Alibaba Cloud infrastructure paired with React & Node.js operational consoles."
    ],
    "security": "Per-tenant API gateway scopes, device token governance, and strict tenant boundary checks before analytics exposure.",
    "resilience": "Asynchronous buffering and partitioned Spark stream jobs preserve telemetry continuity during downstream spikes.",
    "performanceAndCost": "Evaluate latency, throughput, operating cost and recovery against engagement-specific baselines; no numerical benchmark or cost reduction is claimed on this page.",
    "evidence": "The career record supports role and engagement history. Experience letters verify employer, role and dates where available; they do not independently verify the architecture, throughput, security effectiveness or delivery outcomes described here. Client-specific operational evidence remains private.",
    "accessibleDiagramSummary": "IoT/RTLS architecture showing Edge Sensors crossing Apache APISIX into Spring Boot & ThingsBoard, then splitting across Cassandra/Spark and PostgreSQL.",
    "stack": [
      "ThingsBoard",
      "Spring Boot",
      "Cassandra",
      "Apache Spark",
      "Apache APISIX",
      "Alibaba Cloud"
    ],
    "diagramType": "rtls-sdaia"
  },
  {
    "id": "fintech-pci-enterprise",
    "index": "10",
    "evidenceCategory": "enterprise",
    "evidenceLabel": "Client & Enterprise Delivery · Independent",
    "kicker": "Cloud Networking, Fintech Billing & Zero Trust · Feb–Nov 2026",
    "title": "AWS VPC Lattice, Stripe Fintech & PCI DSS 4.0 Modernisation",
    "status": "Career delivery narrative · operational evidence is not published",
    "summary": "Cloud-native modernisation combining AWS VPC Lattice, Istio mTLS, SPIFFE/SPIRE identity, Stripe metered billing, Kafka MirrorMaker 2 fraud streaming, OPA/Kyverno policy gates, and Velero DR.",
    "businessContext": "A growing IoT and metered-billing platform needed to pass strict PCI DSS 4.0 Cardholder Data Environment (CDE) boundaries while scaling multi-region cloud networking and automated subscription billing.",
    "myRole": "Principal Cloud & Enterprise Architect (Independent Consultant) — defined network isolation, workload identity, billing orchestration, and GitOps DR governance.",
    "architecture": "Zero-trust AWS VPC Lattice and PrivateLink service mesh secured by Istio mTLS and SPIFFE/SPIRE, separating Stripe payment tokenization and Kafka MirrorMaker 2 risk streams from general workloads.",
    "architectureProblem": "Monolithic service networking and informal secret handling exposed too wide a CDE scope under PCI DSS 4.0 and lacked automated cross-region disaster recovery.",
    "decisionsAndControls": [
      "Minimized PCI DSS 4.0 CDE blast radius using PrivateLink, WAF, and cryptographic SPIFFE/SPIRE workload identity.",
      "Integrated Stripe Billing & Payments APIs with Kafka MirrorMaker 2 real-time fraud/risk replication.",
      "Enforced Policy-as-Code (OPA, Kyverno, OpenBao), Argo CD/Rollouts GitOps, and OpenTelemetry + Velero DR."
    ],
    "security": "Zero-trust mTLS everywhere, dynamic OpenBao secrets, and OPA/Kyverno admission gates blocking non-compliant deployments.",
    "resilience": "Kafka MirrorMaker 2 active event replication plus tested Velero cluster state backups and progressive Argo Rollouts canaries.",
    "performanceAndCost": "Evaluate latency, throughput, operating cost and recovery against engagement-specific baselines; no numerical benchmark or cost reduction is claimed on this page.",
    "evidence": "The career record supports role and engagement history. Experience letters verify employer, role and dates where available; they do not independently verify the architecture, throughput, security effectiveness or delivery outcomes described here. Client-specific operational evidence remains private.",
    "accessibleDiagramSummary": "Zero-trust fintech topology showing AWS VPC Lattice & Istio mTLS enforcing SPIFFE/SPIRE identity, isolating Stripe PCI DSS 4.0 CDE from Kafka fraud streams and GitOps DR.",
    "stack": [
      "AWS VPC Lattice",
      "Istio mTLS",
      "SPIFFE/SPIRE",
      "Stripe Fintech",
      "Kafka",
      "PCI DSS 4.0"
    ],
    "diagramType": "fintech-pci"
  }
] satisfies CaseStudy[];
