// PSAF design guidance. These are proposed controls and experiment hypotheses,
// not results from the separate ChaosAI application or an executed experiment.
export const pqcLifecycle = [
  ['GOVERN', 'Assign an owner to each migration path, approve cryptographic profiles, and time-limit compatibility exceptions.', 'Policy version, accountable owner, supplier dependencies, migration milestones and exception expiry.'],
  ['IDENTIFY', 'Inventory algorithms, purposes, peers and termination points; prioritize confidentiality lifetime and signature trust lifetime.', 'Path inventory covering TLS/mTLS, PKI, signing, key management, backups and attestation endorsement chains.'],
  ['PREVENT', 'Design replaceable providers, versioned key/signature formats and interoperable protocol profiles.', 'Architecture decisions, peer support matrix, dependency versions and a controlled rollout plan.'],
  ['PROTECT', 'Enforce the approved profile, key access and authentication at each boundary.', 'Negotiated group, validated authentication chain, key-access decisions and rejection of prohibited fallback.'],
  ['VERIFY', 'Test interoperability, performance and policy enforcement independently of availability.', 'Positive and negative tests, handshake distributions, resource measurements and correlated security decisions.'],
  ['DETECT & RESPOND', 'Identify policy drift, provider failures, invalid certificates and attempted downgrade; contain affected paths.', 'Alerts, incident correlation, revocation evidence and bounded retry behavior.'],
  ['RECOVER & IMPROVE', 'Rehearse rotation, restore and rollback while preserving active policy and approved historical verification.', 'Recovery time, restored key/trust-store versions, reconciliation results and updated migration decisions.'],
] as const;

export const pqcScenarios = [
  {
    id: 'PQC-S01', title: 'Cryptographic-profile mismatch',
    fault: 'A required peer cannot negotiate a group permitted by the active profile.',
    invariant: 'Reject the protected connection when no permitted profile is available. A temporary exception requires explicit scope, owner and expiry.',
    evidence: 'Peer versions, offered/negotiated groups, rejection reason, policy version and proof of no protected dispatch on the rejected connection.',
  },
  {
    id: 'PQC-S02', title: 'Handshake degradation',
    fault: 'Apply controlled latency or bandwidth constraints to a TLS path during a profile rollout.',
    invariant: 'Timeouts, retries and resource use remain bounded. Reconnects preserve authentication, authorization and cryptographic policy.',
    evidence: 'Handshake p95/p99, connection errors, retry counts, CPU/memory, recovery time and security-policy decisions.',
  },
  {
    id: 'PQC-S03', title: 'Provider or key-service outage',
    fault: 'A cryptographic provider or required key service becomes unavailable.',
    invariant: 'Operations requiring the unavailable key or provider fail safely. Any permitted continuity path uses an explicitly approved profile and key-access policy.',
    evidence: 'Affected operations, provider/key-access failure records, bounded retries and proof that no unauthorized key use or tool dispatch occurred.',
  },
  {
    id: 'PQC-S04', title: 'Partial certificate or key rotation',
    fault: 'Peers temporarily use different certificate, key or trust-store versions.',
    invariant: 'Required identities and signature chains validate under the rollout policy. Rejected peers cannot bypass identity checks.',
    evidence: 'Rotation inventory, peer compatibility results, chain validation, connection failures and approved rollback state.',
  },
  {
    id: 'PQC-S05', title: 'Restore with legacy cryptographic state',
    fault: 'A restored backup contains older keys, trust stores or policy configuration.',
    invariant: 'Restore the active policy before reopening protected operations. Permit historical decryption or verification only within its documented purpose; new writes use the active profile.',
    evidence: 'Backup/key references, restored policy versions, historical verification results, new-write checks and recovery reconciliation.',
  },
] as const;
