// Portfolio status, not a conformance report for the product repository.
export const twinfra = {
  summary: 'A private-cloud development platform with planned AWS API compatibility. Unmodified AWS CLI, SDK and CloudFormation workflows are a target, not a validated capability.',
  status: 'Development platform · AWS API compatibility is planned',
  reportedDevelopment: ['Single-node development environment', 'Cilium default-deny networking and Argo CD GitOps', 'PostgreSQL with pgvector', 'Keycloak-secured console behind APISIX'],
  compatibility: [
    { area: 'AWS CLI and SDK requests', state: 'Planned · no conformance result published here', acceptance: 'Named service operations, SDK/CLI versions, endpoint configuration, signatures, responses and error behavior compared with AWS.' },
    { area: 'CloudFormation workflows', state: 'Planned · no template-compatibility result published here', acceptance: 'Supported resource types and create/update/delete behavior demonstrated with reproducible templates and cleanup evidence.' },
    { area: 'Identity and isolation', state: 'Target architecture · validation required', acceptance: 'SigV4/IAM policy behavior, denied operations and tenant isolation tested independently of successful requests.' },
    { area: 'Regional disaster recovery', state: 'Target architecture · no measured recovery claim', acceptance: 'Replication, restore and failover exercised against declared RTO/RPO with independent data reconciliation.' },
  ],
} as const;
