export const featuredSystems = [
  { id: 'twinfra', name: 'Twinfra', href: 'https://github.com/amazen33/twinfra', summary: 'AWS-compatible sovereign infrastructure with explicit service and trust boundaries.', status: 'Development platform',
    diagram: 'flowchart LR\n C[CLI / SDK] --> G[API gateway]\n G --> I[Identity and policy]\n G --> K[Kubernetes controllers]\n K --> V[Compute / data services]' },
  { id: 'streaming-rag', name: 'Hybrid Streaming RAG Mesh', href: 'https://github.com/amazen33/omni-stream-RAG-mesh', summary: 'Streaming retrieval with identity, sensitive-data handling and auditable workflows.', status: 'Reference implementation',
    diagram: 'flowchart LR\n U[Authenticated request] --> P[Policy and PII boundary]\n P --> R[Retrieval]\n R --> M[Model inference]\n M --> A[Validated answer]\n P --> E[Audit evidence]' },
  { id: 'chaos-ai', name: 'ChaosAI Architecture Lab', href: 'https://chaos.amazen33.dev/', summary: 'Interactive failure-mode modeling with independent governance and recovery hypotheses.', status: 'Modeling prototype',
    diagram: 'flowchart LR\n H[Agent harness] --> I[Inference]\n H --> G[Governance]\n G --> S[Enterprise services]\n S --> O[Recovery evidence]' },
  { id: 'iot-ee', name: 'IOT-EE & EdgePulse', href: 'https://github.com/amazen33/EdgePulse', summary: 'Enterprise IoT, device integration and tenant-aware platform architecture.', status: 'Engineering project',
    diagram: 'flowchart LR\n D[Devices] --> E[Edge ingress]\n E --> T[Tenant boundary]\n T --> S[Domain services]\n S --> A[Telemetry and analytics]' },
  { id: 'psaf', name: 'Product Security Architecture Framework', href: '/writing/psaf', summary: 'A seven-capability security lifecycle linking architecture decisions to verifiable controls.', status: 'Framework proposal',
    diagram: 'flowchart LR\n G[Govern] --> I[Identify]\n I --> P[Prevent / protect]\n P --> D[Detect / respond]\n D --> R[Recover / improve]\n V[Continuous verification] -.-> P\n V -.-> R' },
  { id: 'rust-hex', name: 'RAG-Rust, K8s Playbook & Hexagonal Lab', href: 'https://github.com/amazen33/RAG-Rust', summary: 'Typed service boundaries, deployment practices and architecture-led implementation.', status: 'Architecture and engineering work',
    diagram: 'flowchart LR\n A[API adapters] --> P[Application ports]\n P --> D[Domain core]\n D --> O[Outbound ports]\n O --> S[Storage / model adapters]' },
] as const;
