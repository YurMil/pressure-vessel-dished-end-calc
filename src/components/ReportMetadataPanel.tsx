import { Field } from './Field';
import { Icon } from './Icon';
import { REPORT_METADATA_FIELDS, type ReportMetadata } from '../lib/reportMetadata';

interface ReportMetadataPanelProps {
  value: ReportMetadata;
  onChange: (next: ReportMetadata) => void;
}

/**
 * Optional project fields printed in the report title block (issue #116), so
 * the QC and blank sheets can be filed straight into an order documentation
 * folder. Values persist locally between calculations — see
 * `lib/reportMetadata.ts`.
 */
export function ReportMetadataPanel({ value, onChange }: ReportMetadataPanelProps) {
  return (
    <section className="card">
      <div className="section-title">
        <Icon name="info" size={18} />
        <span>Report details</span>
      </div>
      <div className="report-metadata-grid">
        {REPORT_METADATA_FIELDS.map(({ key, label, placeholder }) => (
          <Field
            key={key}
            label={label}
            hint={key === 'project' ? 'optional' : undefined}
          >
            <input
              type="text"
              value={value[key]}
              maxLength={60}
              placeholder={placeholder}
              onChange={(event) => onChange({ ...value, [key]: event.target.value })}
            />
          </Field>
        ))}
      </div>
    </section>
  );
}
