export const metadata = {
  title: "GSTPilot Documentation",
  description: "Official documentation for GSTPilot – Your Command Center for GST Compliance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", margin: 0 }}>
        <header style={{ padding: "16px 24px", borderBottom: "1px solid #eee" }}>
          <h2>GSTPilot Docs</h2>
        </header>
        <main style={{ padding: "24px" }}>{children}</main>
      </body>
    </html>
  );
}
