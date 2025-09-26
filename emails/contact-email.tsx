import * as React from "react";

interface ContactEmailProps {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactEmail({
  name,
  email,
  subject,
  message
}: ContactEmailProps) {
  const paragraphs = message
    .split(/\n+/)
    .map((paragraph, index) => (
      <p key={index} style={{ margin: "0 0 12px", color: "#1f2937" }}>
        {paragraph}
      </p>
    ));

  return (
    <div
      style={{
        fontFamily:
          '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        backgroundColor: "#f8fafc",
        padding: "32px"
      }}
    >
      <table
        cellPadding={0}
        cellSpacing={0}
        style={{
          width: "100%",
          maxWidth: 640,
          margin: "0 auto",
          backgroundColor: "#ffffff",
          borderRadius: 24,
          border: "1px solid #e2e8f0",
          boxShadow: "0 20px 60px rgba(15, 23, 42, 0.08)",
          padding: 32
        }}
      >
        <tbody>
          <tr>
            <td>
              <h1
                style={{
                  fontSize: 24,
                  marginBottom: 12,
                  color: "#0f172a"
                }}
              >
                New portfolio inquiry
              </h1>
              <p style={{ margin: "0 0 16px", color: "#334155" }}>
                You have received a new message through your portfolio contact
                form.
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  rowGap: 12,
                  marginBottom: 24
                }}
              >
                <div>
                  <span style={{ color: "#64748b", fontSize: 12 }}>Name</span>
                  <p style={{ margin: "4px 0 0", color: "#0f172a" }}>{name}</p>
                </div>
                <div>
                  <span style={{ color: "#64748b", fontSize: 12 }}>Email</span>
                  <p style={{ margin: "4px 0 0", color: "#0f172a" }}>{email}</p>
                </div>
                <div>
                  <span style={{ color: "#64748b", fontSize: 12 }}>Subject</span>
                  <p style={{ margin: "4px 0 0", color: "#0f172a" }}>{subject}</p>
                </div>
              </div>
              <div
                style={{
                  borderTop: "1px solid #e2e8f0",
                  paddingTop: 16,
                  marginTop: 16
                }}
              >
                <span style={{ color: "#64748b", fontSize: 12 }}>Message</span>
                <div style={{ marginTop: 12 }}>{paragraphs}</div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
