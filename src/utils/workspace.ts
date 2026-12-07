export type CapabilityId = 'store' | 'understand' | 'retrieve' | 'manage' | 'prepare';

export type DocumentCategory = 'all' | 'housing' | 'tax' | 'identity' | 'health';

export interface PaperworkDocument {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<DocumentCategory, 'all'>;
  categoryLabel: string;
  dateLabel: string;
  renewalDate: string;
  statusText: string;
  fileType: string;
  plainSummary: string;
  extractedFields: Array<{ label: string; value: string }>;
  preparedPacket: {
    packetTitle: string;
    recipient: string;
    checklist: string[];
  };
  tags: string[];
}

export function filterDocuments(
  docs: PaperworkDocument[],
  query: string,
  category: DocumentCategory
): PaperworkDocument[] {
  const normalizedQuery = query.trim().toLowerCase();

  return docs.filter((doc) => {
    const categoryMatches = category === 'all' || doc.category === category;
    if (!categoryMatches) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      doc.title,
      doc.issuer,
      doc.categoryLabel,
      doc.plainSummary,
      doc.statusText,
      ...doc.tags,
      ...doc.extractedFields.map((f) => `${f.label} ${f.value}`),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export interface EmailValidationResult {
  valid: boolean;
  error?: string;
}

export function validateEmail(email: string): EmailValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Enter an email address to receive release notes.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address (for example, name@domain.com).' };
  }
  return { valid: true };
}
