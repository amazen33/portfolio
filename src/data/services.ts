export const consultantPositioning = {
  title: 'Independent Enterprise Consultant',
  summary: 'Architecture advisory, technical audits, focused prototypes, and resilience validation.',
} as const;

export interface ConsultingOffering {
  id: string;
  name: string;
  summary: string;
  proposedDuration: {
    min: number;
    max: number;
    unit: 'working days' | 'weeks';
    status: 'Proposed commercial range';
  };
  prerequisites: readonly string[];
  deliverables: readonly string[];
  acceptanceCriteria: readonly string[];
  action: { label: string; href: '/contact' };
}

export const services = [
  {
    id: 'architecture-advisory', name: 'Architecture advisory',
    summary: 'Resolve a defined architecture decision and establish an actionable direction.',
    proposedDuration: { min: 2, max: 5, unit: 'working days', status: 'Proposed commercial range' },
    prerequisites: ['Named decision owner and business goals', 'Current architecture and known constraints', 'Access to relevant stakeholders'],
    deliverables: ['Decision workshop', 'Options assessment and ADRs', 'Prioritized architecture roadmap'],
    acceptanceCriteria: ['Options and trade-offs address the agreed question', 'Decisions identify owners, dependencies and next steps', 'Decision owner reviews the recommendations'],
    action: { label: 'Discuss architecture advisory', href: '/contact' },
  },
  {
    id: 'architecture-security-audit', name: 'Architecture and security audit',
    summary: 'Assess a scoped system and identify architecture and security risks.',
    proposedDuration: { min: 1, max: 2, unit: 'weeks', status: 'Proposed commercial range' },
    prerequisites: ['Agreed systems and review boundaries', 'Read access to relevant code, configuration and design records', 'Security and system owners available for clarification'],
    deliverables: ['Architecture and trust-boundary assessment', 'Evidence-backed findings with risk priorities', 'Remediation backlog and owner walkthrough'],
    acceptanceCriteria: ['Each finding states affected scope and supporting evidence', 'Recommendations identify priorities and verification steps', 'Unreviewed areas and evidence gaps are recorded'],
    action: { label: 'Scope an architecture audit', href: '/contact' },
  },
  {
    id: 'ai-integration-prototype', name: 'AI integration prototype',
    summary: 'Evaluate one AI-assisted workflow and its integration boundaries.',
    proposedDuration: { min: 2, max: 4, unit: 'weeks', status: 'Proposed commercial range' },
    prerequisites: ['One bounded use case and success criteria', 'Approved synthetic or sanitized evaluation data', 'Authorized development environment and service access'],
    deliverables: ['Runnable prototype with documented setup', 'Evaluation results and integration decisions', 'Handover with limitations and next steps'],
    acceptanceCriteria: ['The agreed workflow runs reproducibly', 'Evaluation records meet the agreed criteria or explain deviations', 'Authorization, data validation and failure paths are demonstrated'],
    action: { label: 'Discuss an AI prototype', href: '/contact' },
  },
  {
    id: 'modernization-sprint', name: 'Modernization sprint',
    summary: 'Design and implement a bounded modernization slice.',
    proposedDuration: { min: 2, max: 4, unit: 'weeks', status: 'Proposed commercial range' },
    prerequisites: ['Selected migration slice and baseline behavior', 'Code and test environment access', 'Agreed compatibility and rollback requirements'],
    deliverables: ['Target design and migration ADR', 'Implemented migration slice', 'Compatibility results and operational handover'],
    acceptanceCriteria: ['Agreed behavior and integration checks pass', 'Migration and rollback steps are reproducible', 'Remaining dependencies and rollout decisions are documented'],
    action: { label: 'Scope a modernization sprint', href: '/contact' },
  },
  {
    id: 'resilience-validation-sprint', name: 'Resilience validation sprint',
    summary: 'Validate one failure hypothesis through a controlled experiment in an isolated system.',
    proposedDuration: { min: 1, max: 3, unit: 'weeks', status: 'Proposed commercial range' },
    prerequisites: ['Explicit authorization and an isolated target', 'Measured baseline, SLO and recovery objective', 'Fault scope, abort thresholds and cleanup owner', 'Telemetry and independent business and security records'],
    deliverables: ['Experiment plan and bounded fault configuration', 'Recovery measurements and invariant reconciliation', 'Cleanup evidence and experiment report'],
    acceptanceCriteria: ['Baseline, fault and recovery windows are recorded', 'Recovery and business and security invariants are evaluated independently', 'Cleanup is verified and missing evidence leaves a result unevaluated'],
    action: { label: 'Plan resilience validation', href: '/contact' },
  },
] as const satisfies readonly ConsultingOffering[];
