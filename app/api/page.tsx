export default function ApiDocs() {
  return (
    <div>
      <h1>API Reference</h1>
      <p>
        GSTPilot exposes secure REST APIs for internal dashboard operations and future
        integrations with accounting systems.
      </p>

      <h2>Base URL</h2>
      <code>https://api.gstpilot.in</code>

      <h2>Authentication</h2>
      <p>
        All API endpoints require JWT-based authentication issued upon successful login.
      </p>

      <h2>Core Endpoints</h2>
      <ul>
        <li>POST /auth/login – User authentication</li>
        <li>POST /clients – Create new client</li>
        <li>POST /invoices/upload – Upload invoice data</li>
        <li>POST /validation/run – Trigger validation</li>
        <li>POST /json/generate – Generate GSTR-1 JSON</li>
        <li>GET /filing-status – Fetch monthly filing status</li>
      </ul>

      <p>
        Detailed endpoint specifications and request/response schemas will be expanded
        as the API evolves.
      </p>
    </div>
  );
}
