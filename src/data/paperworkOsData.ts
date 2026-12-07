import type { CapabilityId, PaperworkDocument } from '../utils/workspace';

export interface CapabilityDefinition {
  id: CapabilityId;
  index: string;
  label: string;
  headline: string;
  description: string;
  outcome: string;
  metric: string;
}

export const CAPABILITIES: CapabilityDefinition[] = [
  {
    id: 'store',
    index: '01',
    label: 'Store',
    headline: 'Encrypted local-first document vault',
    description:
      'Drop scans, PDFs, receipts, and government letters into a single folder. PaperworkOS encrypts every file on your machine with AES-256-GCM before optional household sync.',
    outcome: 'Zero scattered email attachments or loose desktop folders.',
    metric: '100% local key ownership',
  },
  {
    id: 'understand',
    index: '02',
    label: 'Understand',
    headline: 'Plain-language extraction without reading 18 pages',
    description:
      'Every contract, medical bill, and policy schedule is parsed into clean structured fields—notice deadlines, deductibles, IBANs, and renewal clauses surfaced automatically.',
    outcome: 'Turn dense legal and insurance PDFs into clear answers.',
    metric: '1.8s average parse time',
  },
  {
    id: 'retrieve',
    index: '03',
    label: 'Retrieve',
    headline: 'Instant search by question, date, or account number',
    description:
      'Find your landlord’s deposit clause, child’s immunization date, or last year’s property tax ID in milliseconds—even when the original scan had a generic filename like IMG_4021.',
    outcome: 'Locate any household record in under two seconds.',
    metric: 'Offline full-text + semantic index',
  },
  {
    id: 'manage',
    index: '04',
    label: 'Manage',
    headline: 'Quiet renewal reminders before deadlines pass',
    description:
      'Track passport expirations, lease notice windows, vehicle inspections, and annual tax filings on one household timeline without manual calendar entry.',
    outcome: 'Never miss a 60-day cancellation window or renewal.',
    metric: '4.5 hrs/month saved per household',
  },
  {
    id: 'prepare',
    index: '05',
    label: 'Prepare',
    headline: 'Ready-to-submit packets for banks, schools, and visas',
    description:
      'Select a goal such as mortgage pre-approval or visa renewal and PaperworkOS gathers the exact documents, redacts unrelated lines, and compiles a labeled PDF packet.',
    outcome: 'Reduce multi-hour form preparation to one review click.',
    metric: '1-click verified packet export',
  },
];

export const WORKBENCH_DOCUMENTS: PaperworkDocument[] = [
  {
    id: 'lease-2026',
    title: 'Residential Lease Agreement — Apt 4B',
    issuer: 'Northbridge Property Management',
    category: 'housing',
    categoryLabel: 'Housing',
    dateLabel: 'Signed Oct 14, 2025',
    renewalDate: 'Notice due Aug 15, 2026',
    statusText: 'Active · 60-day notice window',
    fileType: 'PDF · 14 pages',
    plainSummary:
      'Fixed 12-month tenancy at $2,450/month. Written notice required 60 days before October 31 to avoid automatic month-to-month conversion at +4% cap.',
    extractedFields: [
      { label: 'Monthly Rent', value: '$2,450.00' },
      { label: 'Security Deposit', value: '$2,450.00 (Escrow #8841)' },
      { label: 'Notice Deadline', value: 'Aug 15, 2026' },
      { label: 'Pet & Utility Clause', value: 'Water & heating included' },
    ],
    preparedPacket: {
      packetTitle: 'Proof of Address & Tenancy Verification Packet',
      recipient: 'City School District Enrollment',
      checklist: [
        'Signed Lease Pages 1 & 14 (extracted)',
        'October Utility Confirmation attached',
        'Landlord contact summary formatted',
      ],
    },
    tags: ['rent', 'landlord', 'deposit', 'apt 4b', 'lease'],
  },
  {
    id: 'tax-2025',
    title: 'Consolidated Tax & Wage Statement 2025',
    issuer: 'Federal Revenue Service · Form W-2 / 1099',
    category: 'tax',
    categoryLabel: 'Tax & Finance',
    dateLabel: 'Issued Jan 29, 2026',
    renewalDate: 'Filing due Apr 15, 2026',
    statusText: 'Ready for filing · 3 receipts linked',
    fileType: 'PDF · 6 pages',
    plainSummary:
      'Annual household wage statement paired with deductible home-office and childcare receipts. Pre-checked against last year’s employer EIN and withholding totals.',
    extractedFields: [
      { label: 'Employer EIN', value: '94-3829104' },
      { label: 'Gross Compensation', value: '$118,400.00' },
      { label: 'Tax Withheld', value: '$22,610.00' },
      { label: 'Linked Deductions', value: '$4,120.00 across 3 files' },
    ],
    preparedPacket: {
      packetTitle: '2025 CPA & Mortgage Income Packet',
      recipient: 'Certified Public Accountant / Lender',
      checklist: [
        '2025 W-2 & 1099-INT bundled',
        'Childcare receipt totals summarized',
        'SSN partially masked for preview export',
      ],
    },
    tags: ['w2', 'taxes', 'cpa', 'income', 'mortgage', 'deductions'],
  },
  {
    id: 'passport-2026',
    title: 'Passport & Travel Authorization Record',
    issuer: 'Department of State · Household Vault',
    category: 'identity',
    categoryLabel: 'Identity',
    dateLabel: 'Issued Jun 11, 2017',
    renewalDate: 'Expires Jun 10, 2027 (6-mo travel rule: Dec 2026)',
    statusText: 'Renewal alert scheduled · Dec 2026',
    fileType: 'Encrypted Scan · 2 pages',
    plainSummary:
      'Primary adult passport valid until June 2027. Most international destinations enforce a 6-month validity window, making December 10, 2026 the practical cutoff.',
    extractedFields: [
      { label: 'Document Number', value: '591••••42 (masked)' },
      { label: 'Issue Date', value: 'Jun 11, 2017' },
      { label: 'Expiration Date', value: 'Jun 10, 2027' },
      { label: '6-Month Cutoff', value: 'Dec 10, 2026' },
    ],
    preparedPacket: {
      packetTitle: 'Schengen Visa & Renewal Application Packet',
      recipient: 'Consular Appointment Desk',
      checklist: [
        'Passport bio page scan (300 DPI)',
        'DS-82 renewal fields pre-filled',
        'Proof of residence matched from Lease 4B',
      ],
    },
    tags: ['passport', 'visa', 'travel', 'identity', 'renewal'],
  },
  {
    id: 'health-eob-2026',
    title: 'Pediatric Dental & Vision EOB Summary',
    issuer: 'Pacific Care Health Plan',
    category: 'health',
    categoryLabel: 'Health',
    dateLabel: 'Processed Feb 18, 2026',
    renewalDate: 'FSA claim deadline Mar 31, 2027',
    statusText: 'Reimbursable · $340.00 eligible',
    fileType: 'PDF · 4 pages',
    plainSummary:
      'Explanation of Benefits showing $340.00 out-of-pocket balance eligible for HSA/FSA reimbursement. Provider itemized receipt is automatically matched to Claim #PC-904.',
    extractedFields: [
      { label: 'Claim Reference', value: 'PC-904-2281' },
      { label: 'Billed Total', value: '$610.00' },
      { label: 'Plan Covered', value: '$270.00' },
      { label: 'FSA Eligible Balance', value: '$340.00' },
    ],
    preparedPacket: {
      packetTitle: 'FSA Reimbursement Claim Bundle',
      recipient: 'Employer Benefits Portal',
      checklist: [
        'Itemized provider invoice merged',
        'Plan EOB Page 2 highlighted',
        'Claim amount & service date pre-filled',
      ],
    },
    tags: ['medical', 'fsa', 'hsa', 'reimbursement', 'dental', 'health'],
  },
];

export interface ProofOutcome {
  label: string;
  value: string;
  context: string;
}

export const HOUSEHOLD_OUTCOMES: ProofOutcome[] = [
  {
    label: 'Weekly admin reclaimed',
    value: '68%',
    context: 'Less time hunting for PDFs, filling recurring forms, and re-entering household details',
  },
  {
    label: 'Retrieval speed',
    value: '< 1.5s',
    context: 'Local semantic + OCR lookup across ten years of scans, statements, and contracts',
  },
  {
    label: 'Cloud exposure',
    value: '0 bytes',
    context: 'Documents stay encrypted inside your desktop vault unless you explicitly export',
  },
  {
    label: 'Supported formats',
    value: '3 OS',
    context: 'Native desktop builds for macOS (.dmg), Windows (.exe), and Linux (.AppImage)',
  },
];
