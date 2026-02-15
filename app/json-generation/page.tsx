export default function JsonGenerationDocs() {
  return (
    <div>
      <h1>GSTR-1 JSON Generation</h1>
      <p>
        GSTPilot generates GST Portal-compatible JSON files from validated invoice data,
        ensuring seamless upload through the GST Offline Tool.
      </p>

      <h2>What Yaksh Generates</h2>
      <ul>
        <li>B2B invoices grouped by customer GSTIN</li>
        <li>B2CL and B2CS transactions</li>
        <li>Credit/Debit notes (CDNR)</li>
        <li>Export invoices (EXP)</li>
        <li>HSN summary aggregation</li>
      </ul>

      <h2>Workflow</h2>
      <ol>
        <li>Validated data is processed by Yaksh</li>
        <li>Transactions are classified into GST sections</li>
        <li>System builds GST-compliant JSON structure</li>
        <li>Consultant downloads JSON file</li>
        <li>File uploaded via GST Offline Tool for filing</li>
      </ol>

      <p>
        This ensures accuracy while retaining manual control over final GST portal submission.
      </p>
    </div>
  );
}
