"use client";

/** Visitor-facing banner for a failed form submission (network / server errors). */
export default function FormSubmitError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      style={{
        backgroundColor: "#fdecea",
        border: "1px solid #f5c2c0",
        color: "#b42318",
        borderRadius: "6px",
        padding: "10px 14px",
        fontSize: "14px",
        margin: "12px 0",
        textAlign: "left",
      }}
    >
      {message}
    </div>
  );
}
