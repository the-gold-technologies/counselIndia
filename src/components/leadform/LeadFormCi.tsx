"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { submitLead } from "@/services/leadService";

const NAME_MAX = 100;
const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const MOBILE_RE = /^[6-9]\d{9}$/;

/**
 * Lead form of the old /leadform_ci page (linked from ads, social posts and the website pop-up).
 * `formId` is the ?id= of the link, e.g. "website_popup" or "socialmedia_organic", and is kept
 * as the lead's source so the team can see where the lead came from.
 */
export default function LeadFormCi({ formId }: { formId: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const n = name.trim();
    const em = email.trim();
    const m = mobile.trim();
    if (!n) return setError("Please enter your full name");
    if (!EMAIL_RE.test(em)) return setError("Please enter a valid email address");
    if (!MOBILE_RE.test(m))
      return setError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9");

    setSubmitting(true);
    const res = await submitLead({
      category: "leadform-data",
      name: n,
      email: em,
      mobile: m,
      medium: formId || "leadform",
      source: "Lead Form (leadform_ci)",
      extraData: { formId },
    });
    if (!res.success) {
      setSubmitting(false);
      return setError(res.error || "Something went wrong. Please try again.");
    }
    router.push("/thank-you-course");
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="lf-name" className="form-label fw-semibold">
          Full Name
        </label>
        <input
          id="lf-name"
          type="text"
          className="form-control"
          value={name}
          maxLength={NAME_MAX}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          autoComplete="name"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="lf-email" className="form-label fw-semibold">
          Email
        </label>
        <input
          id="lf-email"
          type="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
          autoComplete="email"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="lf-mobile" className="form-label fw-semibold">
          Mobile No.
        </label>
        <input
          id="lf-mobile"
          type="tel"
          inputMode="numeric"
          className="form-control"
          value={mobile}
          maxLength={10}
          onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
          placeholder="10-digit mobile number"
          autoComplete="tel-national"
        />
      </div>
      {error && (
        <p className="text-danger small mb-3" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="btn btn-primary btn-hover-secondary w-100 btn-submit"
        disabled={submitting}
      >
        {submitting ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}
