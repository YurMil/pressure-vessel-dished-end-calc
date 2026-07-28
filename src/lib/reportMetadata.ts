/**
 * Project metadata for manufacturing reports (cadautoscript.com issue #116).
 *
 * The QC and blank reports are what reach the shop floor and the order
 * documentation folder, but they only offered a hand-written "Job No"
 * blank. These fields identify the project the sheet belongs to, and persist
 * in localStorage because they stay the same across a working session — an
 * engineer detailing several heads for one order types the project once.
 *
 * Mirrors the same module in the Blind Flange Calculator so both tools print
 * an identical title block.
 */

export type ReportMetadata = {
  project: string;
  orderNumber: string;
  itemTag: string;
  revision: string;
  author: string;
};

export const EMPTY_REPORT_METADATA: ReportMetadata = {
  project: '',
  orderNumber: '',
  itemTag: '',
  revision: '',
  author: '',
};

export const REPORT_METADATA_FIELDS: Array<{
  key: keyof ReportMetadata;
  label: string;
  placeholder: string;
}> = [
  { key: 'project', label: 'Project', placeholder: 'e.g. Tank farm expansion' },
  { key: 'orderNumber', label: 'Order No.', placeholder: 'e.g. PO-2026-0142' },
  { key: 'itemTag', label: 'Item / Tag', placeholder: 'e.g. V-101 top head' },
  { key: 'revision', label: 'Revision', placeholder: 'e.g. A' },
  { key: 'author', label: 'Prepared by', placeholder: 'Your name' },
];

const STORAGE_KEY = 'dished-end:report-metadata:v1';
/** Keeps a hand-edited storage entry from distorting the printed header. */
const MAX_FIELD_LENGTH = 60;

const FIELD_KEYS = REPORT_METADATA_FIELDS.map((field) => field.key);

const sanitizeField = (value: unknown): string =>
  typeof value === 'string' ? value.trim().slice(0, MAX_FIELD_LENGTH) : '';

/** Normalizes arbitrary input (storage, imports) into a complete object. */
export function sanitizeReportMetadata(value: unknown): ReportMetadata {
  if (!value || typeof value !== 'object') return { ...EMPTY_REPORT_METADATA };
  const raw = value as Record<string, unknown>;
  const result = { ...EMPTY_REPORT_METADATA };
  for (const key of FIELD_KEYS) {
    result[key] = sanitizeField(raw[key]);
  }
  return result;
}

export function loadReportMetadata(): ReportMetadata {
  if (typeof window === 'undefined') return { ...EMPTY_REPORT_METADATA };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeReportMetadata(JSON.parse(raw)) : { ...EMPTY_REPORT_METADATA };
  } catch {
    // Corrupt entry or storage disabled (private mode) — metadata is optional.
    return { ...EMPTY_REPORT_METADATA };
  }
}

export function saveReportMetadata(metadata: ReportMetadata): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitizeReportMetadata(metadata)));
  } catch {
    // Storage full or disabled: the report still prints what was typed.
  }
}

/** True when at least one field carries content worth printing. */
export function hasReportMetadata(metadata: ReportMetadata | null | undefined): boolean {
  if (!metadata) return false;
  return FIELD_KEYS.some((key) => metadata[key].trim().length > 0);
}
