"use client";
// Alumni Registration form (/alumni-registration).
// Sends multipart form data to the Admin Panel: POST /api/alumni/register.
// The registration is saved as Inactive / not approved and shows up in Admin → Alumni,
// where the team activates it to list it in the public alumni directory.
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getActiveCourses } from "@/services/courseService";
import { MESSAGES } from "@/services/leadService";

const MAX_FILE_MB = 2;

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "14.5px",
  fontWeight: 400,
  color: "#333333",
  marginBottom: "8px",
  fontFamily: "'Poppins', sans-serif",
  textAlign: "left",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: "46px",
  borderRadius: "5px",
  boxShadow: "0 0 5px rgba(0, 0, 0, 0.3)",
  border: "0.8px solid black",
  padding: "8px 14px",
  fontSize: "14px",
  backgroundColor: "#ffffff",
  color: "#212529",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "'Poppins', sans-serif",
  textAlign: "left",
};

const Req = () => <span style={{ color: "red" }}>*</span>;

type Errors = Record<string, string>;

// Top to bottom as shown on the page: the first one with an error gets the focus
const FIELD_ORDER = [
  "name",
  "email",
  "mobile",
  "programName",
  "profession",
  "skills",
  "certificate",
  "image",
  "terms",
];

// One message per field, keyed by the input's name
function validate(fd: FormData): Errors {
  const errors: Errors = {};
  const text = (k: string) => String(fd.get(k) ?? "").trim();
  const file = (k: string) => {
    const v = fd.get(k);
    return v instanceof File && v.size > 0 ? v : null;
  };
  const tooBig = (f: File) => f.size > MAX_FILE_MB * 1024 * 1024;

  if (!text("name")) errors.name = "Please enter your full name.";
  else if (!/^[A-Za-z .'-]{2,150}$/.test(text("name")))
    errors.name = "Use letters and spaces only (at least 2 letters).";

  if (!text("email")) errors.email = "Please enter your email address.";
  else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(text("email")))
    errors.email = "Please enter a valid email address.";

  if (!text("mobile")) errors.mobile = "Please enter your mobile number.";
  else if (!/^[6-9]\d{9}$/.test(text("mobile")))
    errors.mobile = "Enter a 10-digit number starting with 6, 7, 8 or 9.";

  if (!text("programName")) errors.programName = "Please enter the program you completed.";
  if (!text("profession")) errors.profession = "Please enter your current profession.";
  if (!text("skills")) errors.skills = "Please enter the skills you learned.";

  const certificate = file("certificate");
  if (!certificate) errors.certificate = "Please upload your program certificate.";
  else if (!(certificate.type.startsWith("image/") || certificate.type === "application/pdf"))
    errors.certificate = "The certificate must be an image or a PDF.";
  else if (tooBig(certificate))
    errors.certificate = `This file is too large. The limit is ${MAX_FILE_MB} MB.`;

  const photo = file("image");
  if (!photo) errors.image = "Please upload your photo.";
  else if (!photo.type.startsWith("image/"))
    errors.image = "Your photo must be an image (JPG, PNG or WebP).";
  else if (tooBig(photo)) errors.image = `This file is too large. The limit is ${MAX_FILE_MB} MB.`;

  if (fd.get("terms") !== "on")
    errors.terms = "Please agree to the Terms & Conditions and Privacy Policy.";

  return errors;
}

function FieldError({ name, errors }: { name: string; errors: Errors }) {
  if (!errors[name]) return null;
  return (
    <p id={`alumni-error-${name}`} className="alumni-field-error">
      {errors[name]}
    </p>
  );
}

export default function AlumniRegistrationForm() {
  const [programs, setPrograms] = useState<string[]>([]);
  const [mobile, setMobile] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Errors>({});
  const [isSuccess, setIsSuccess] = useState(false);

  // Program names from the course list, offered as suggestions (the field stays free text)
  useEffect(() => {
    let alive = true;
    getActiveCourses()
      .then((courses) => {
        if (alive) setPrograms([...new Set(courses.map((c) => c.name).filter(Boolean))].sort());
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);

    const errors = validate(fd);
    setFieldErrors(errors);
    const firstInvalid = FIELD_ORDER.find((k) => errors[k]);
    if (firstInvalid) {
      form.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setBusy(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_ADMIN_API_URL || ""}/api/alumni/register`,
        {
          method: "POST",
          body: fd,
        }
      );
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        setIsSuccess(true);
        window.scrollTo({ top: 100, behavior: "smooth" });
        return;
      }
      setError(
        res.status === 429
          ? MESSAGES.rateLimit
          : res.status >= 500
            ? MESSAGES.server
            : json?.error || MESSAGES.generic
      );
    } catch {
      setError(navigator.onLine === false ? MESSAGES.offline : MESSAGES.network);
    } finally {
      setBusy(false);
    }
  }

  // The message goes away as soon as the visitor changes that field
  function clearFieldError(e: React.FormEvent<HTMLFormElement>) {
    const { name } = e.target as HTMLInputElement;
    setFieldErrors((prev) => (prev[name] ? { ...prev, [name]: "" } : prev));
  }

  const invalid = (name: string) => ({
    "aria-invalid": Boolean(fieldErrors[name]),
    "aria-describedby": fieldErrors[name] ? `alumni-error-${name}` : undefined,
  });

  return (
    <div className="contact-section" style={{ padding: "35px 0 70px", backgroundColor: "#ffffff" }}>
      <style>{`
        .alumni-reg-card {
          border-radius: 5px !important;
          box-shadow: 0 0 5px rgba(0, 0, 0, 0.2) !important;
          border: 0.5px solid black !important;
          background-color: #ffffff;
          padding: 35px 40px;
          box-sizing: border-box;
          max-width: 850px;
          width: 100%;
          margin: 0 auto;
          text-align: left;
        }
        .alumni-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px 22px; margin-bottom: 20px; }
        .alumni-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px 22px; margin-bottom: 20px; }
        @media (max-width: 768px) {
          .alumni-reg-card { padding: 24px 18px; }
          .alumni-grid-3, .alumni-grid-2 { grid-template-columns: 1fr !important; }
        }
        .alumni-file-input {
          width: 100%; height: 46px; border-radius: 5px !important;
          box-shadow: 0 0 5px rgba(0, 0, 0, 0.3) !important; border: 0.8px solid black !important;
          padding: 0 !important; font-size: 14px; background-color: #ffffff; color: #212529;
          outline: none; box-sizing: border-box; font-family: 'Poppins', sans-serif; cursor: pointer;
        }
        .alumni-file-input::file-selector-button {
          background-color: #eaedf1; border: none; border-right: 0.8px solid black; height: 100%;
          padding: 0 16px; margin-right: 14px; font-family: 'Poppins', sans-serif; font-size: 14px;
          color: #212529; cursor: pointer;
        }
        .alumni-reg-card input[aria-invalid="true"] {
          border-color: #dc2626 !important;
          box-shadow: 0 0 5px rgba(220, 38, 38, 0.35) !important;
        }
        .alumni-field-error {
          color: #dc2626; font-size: 13px; line-height: 1.4; margin: 6px 0 0;
          font-family: 'Poppins', sans-serif; text-align: left;
        }
      `}</style>

      <div
        className="container custom-container"
        style={{ maxWidth: "1170px", margin: "0 auto", padding: "0 16px" }}
      >
        <div className="alumni-reg-card">
          {isSuccess ? (
            <div
              style={{
                padding: "36px 20px",
                textAlign: "center",
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  backgroundColor: "#dcfce7",
                  color: "#16a34a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 18px",
                  fontSize: "28px",
                  fontWeight: "bold",
                }}
              >
                ✓
              </div>
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#15803d",
                  marginBottom: "8px",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Registration Submitted Successfully!
              </h3>
              <p
                style={{
                  color: "#4b5563",
                  fontSize: "15px",
                  marginBottom: "24px",
                }}
              >
                Thank you for registering with the Counsel India Alumni Network. Our team will
                verify your certificate and list your profile once it is approved.
              </p>
              <Link
                href="/alumni"
                style={{
                  display: "inline-block",
                  backgroundColor: "#07a64b",
                  color: "#ffffff",
                  padding: "11px 32px",
                  borderRadius: "5px",
                  fontWeight: 600,
                  textDecoration: "none",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Back to Alumni
              </Link>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: "22px" }}>
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  <b style={{ color: "red", fontWeight: 700 }}>Note : </b>{" "}
                  <span style={{ color: "#333333" }}>
                    Each document should be less than or equal to {MAX_FILE_MB} MB.
                  </span>
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  style={{
                    backgroundColor: "#fef2f2",
                    border: "1px solid #fecaca",
                    color: "#dc2626",
                    padding: "12px 16px",
                    borderRadius: "5px",
                    marginBottom: "20px",
                    fontSize: "14px",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} onChange={clearFieldError} noValidate>
                <div className="alumni-grid-3">
                  <div>
                    <label style={labelStyle} htmlFor="alumni-name">
                      Full Name
                      <Req />
                    </label>
                    <input
                      id="alumni-name"
                      name="name"
                      {...invalid("name")}
                      type="text"
                      placeholder="Full Name"
                      required
                      maxLength={150}
                      autoComplete="name"
                      style={inputStyle}
                    />
                    <FieldError name="name" errors={fieldErrors} />
                  </div>
                  <div>
                    <label style={labelStyle} htmlFor="alumni-email">
                      Email
                      <Req />
                    </label>
                    <input
                      id="alumni-email"
                      name="email"
                      {...invalid("email")}
                      type="email"
                      placeholder="Email"
                      required
                      maxLength={100}
                      autoComplete="email"
                      style={inputStyle}
                    />
                    <FieldError name="email" errors={fieldErrors} />
                  </div>
                  <div>
                    <label style={labelStyle} htmlFor="alumni-mobile">
                      Mobile
                      <Req />
                    </label>
                    <input
                      id="alumni-mobile"
                      name="mobile"
                      {...invalid("mobile")}
                      type="tel"
                      inputMode="numeric"
                      placeholder="Phone Number (10 digits)"
                      required
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      autoComplete="tel-national"
                      style={inputStyle}
                    />
                    <FieldError name="mobile" errors={fieldErrors} />
                  </div>
                </div>

                <div className="alumni-grid-3">
                  <div>
                    <label style={labelStyle} htmlFor="alumni-program">
                      Program Name
                      <Req />
                    </label>
                    <input
                      id="alumni-program"
                      name="programName"
                      {...invalid("programName")}
                      type="text"
                      list="alumni-program-list"
                      placeholder="Program you completed"
                      required
                      maxLength={200}
                      style={inputStyle}
                    />
                    <FieldError name="programName" errors={fieldErrors} />
                    <datalist id="alumni-program-list">
                      {programs.map((p) => (
                        <option key={p} value={p} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label style={labelStyle} htmlFor="alumni-profession">
                      Current Profession
                      <Req />
                    </label>
                    <input
                      id="alumni-profession"
                      name="profession"
                      {...invalid("profession")}
                      type="text"
                      placeholder="Enter your current profession"
                      required
                      maxLength={150}
                      style={inputStyle}
                    />
                    <FieldError name="profession" errors={fieldErrors} />
                  </div>
                  <div>
                    <label style={labelStyle} htmlFor="alumni-cert-id">
                      Certificate ID
                    </label>
                    <input
                      id="alumni-cert-id"
                      name="certificateNumber"
                      type="text"
                      placeholder="Certificate ID (if any)"
                      maxLength={50}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle} htmlFor="alumni-skills">
                    Skills Learned
                    <Req />
                  </label>
                  <input
                    id="alumni-skills"
                    name="skills"
                    {...invalid("skills")}
                    type="text"
                    placeholder="e.g. Counselling Psychology, CBT, Child Assessment"
                    required
                    maxLength={500}
                    style={inputStyle}
                  />
                  <FieldError name="skills" errors={fieldErrors} />
                </div>

                <div className="alumni-grid-2">
                  <div>
                    <label style={labelStyle} htmlFor="alumni-certificate">
                      Upload Your Program Certificate
                      <Req />
                    </label>
                    <input
                      id="alumni-certificate"
                      name="certificate"
                      {...invalid("certificate")}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,application/pdf"
                      required
                      className="alumni-file-input"
                    />
                    <FieldError name="certificate" errors={fieldErrors} />
                  </div>
                  <div>
                    <label style={labelStyle} htmlFor="alumni-photo">
                      Upload Your Photo
                      <Req />
                    </label>
                    <input
                      id="alumni-photo"
                      name="image"
                      {...invalid("image")}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      required
                      className="alumni-file-input"
                    />
                    <FieldError name="image" errors={fieldErrors} />
                  </div>
                </div>

                <label
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start",
                    fontSize: "14px",
                    color: "#333333",
                    fontFamily: "'Poppins', sans-serif",
                    marginTop: "6px",
                  }}
                >
                  <input
                    type="checkbox"
                    name="terms"
                    required
                    {...invalid("terms")}
                    style={{ marginTop: "3px" }}
                  />
                  <span>
                    I agree to the{" "}
                    <Link href="/terms-condition" target="_blank" style={{ color: "#07a64b" }}>
                      Terms &amp; Conditions
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy-policy" target="_blank" style={{ color: "#07a64b" }}>
                      Privacy Policy
                    </Link>
                    , and to Counsel India listing my name, photo, program and skills in its alumni
                    directory once approved.
                    <Req />
                  </span>
                </label>
                <FieldError name="terms" errors={fieldErrors} />

                <div style={{ textAlign: "center", marginTop: "24px" }}>
                  <button
                    type="submit"
                    disabled={busy}
                    className="btn btn-primary btn-hover-primary"
                    style={{
                      backgroundColor: "#07a64b",
                      border: "0.8px solid black",
                      borderRadius: "5px",
                      boxShadow: "0 0 5px rgba(0, 0, 0, 0.3)",
                      color: "#ffffff",
                      height: "50px",
                      minWidth: "190px",
                      padding: "0 50px",
                      fontSize: "17px",
                      fontWeight: 700,
                      cursor: busy ? "not-allowed" : "pointer",
                      fontFamily: "'Poppins', sans-serif",
                    }}
                  >
                    {busy ? "Submitting…" : "Submit"}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
