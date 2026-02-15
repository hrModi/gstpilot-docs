export default function ValidationDocs() {
  return (
    <div>
      <h1>Invoice Data Validation</h1>
      <p>
        Yaksh, the intelligent guardian inside GSTPilot, automatically validates uploaded
        invoice data to detect errors before JSON generation and filing.
      </p>

      <h2>Validation Checks Performed</h2>
      <ul>
        <li>GSTIN format verification</li>
        <li>Duplicate invoice number detection</li>
        <li>Tax calculation mismatch checks</li>
        <li>Required field completeness validation</li>
        <li>Date format and logical range validation</li>
        <li>HSN/SAC code structure validation</li>
      </ul>

      <h2>How Validation Works</h2>
      <ol>
        <li>Upload invoice Excel or Tally export</li>
        <li>Yaksh scans each row</li>
        <li>Errors are categorized and displayed</li>
        <li>Consultant fixes issues and re-validates</li>
      </ol>

      <p>
        Only error-free data proceeds to JSON generation to ensure accurate GST filing.
      </p>
    </div>
  );
}
