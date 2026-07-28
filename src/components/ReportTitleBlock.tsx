import { REPORT_METADATA_FIELDS, hasReportMetadata, type ReportMetadata } from '../lib/reportMetadata';

interface ReportTitleBlockProps {
  metadata: ReportMetadata | null | undefined;
}

/**
 * Project title block printed under the report heading (issue #116), so the
 * sheet can be filed straight into an order documentation folder.
 *
 * Renders nothing when no field was filled, leaving the original header
 * layout untouched. Fields left empty print as a rule so a printed sheet can
 * still be completed by hand.
 */
export function ReportTitleBlock({ metadata }: ReportTitleBlockProps) {
  if (!hasReportMetadata(metadata)) return null;

  return (
    <dl className="report-title-block">
      {REPORT_METADATA_FIELDS.map(({ key, label }) => (
        <div key={key} className="report-title-block__row">
          <dt>{label}</dt>
          <dd className={metadata![key] ? undefined : 'report-title-block__blank'}>
            {metadata![key] || ''}
          </dd>
        </div>
      ))}
    </dl>
  );
}
