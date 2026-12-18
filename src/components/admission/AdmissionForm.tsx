"use client";
/**
 * CI admission form (/admissionformcommon). Same fields and rules as the old Laravel form
 * (addmissionform2.blade.php). Sends multipart data to the admin API, which stores the
 * documents and creates the application under Admin → Admissions with status "Pending".
 */
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import FormSubmitError from "@/components/common/FormSubmitError";
import { MESSAGES } from "@/services/leadService";
import { getCountries, type CountryLocationOption } from "@/services/locationService";

// Used only when the admin's course list can't be loaded.
const FALLBACK_COURSES: [string, string][] = [
  ["Counselling_Master_Course_Foundation", "Counselling Master Course- Foundation"],
  ["Certificate_in_Child_Psychology", "Certificate in Child Psychology"],
  ["Advanced_Certificate_in_Child_Psychology", "Advanced Certificate in Child Psychology"],
  ["Parenting_Master_Program", "Parenting Master Program"],
  [
    "PG_Diploma_in_Counselling_Psychology",
    "PG Diploma in Counselling Psychology & Clinical Skills",
  ],
  ["Business_Growth_Master_Course", "Business Growth Master Course"],
  ["Counselling_Master_Course_Intermediate", "Counselling Master Course - Intermediate"],
  [
    "Psychology_Internship_Counselling_Psychology",
    "Psychology Internship (Counselling Psychology)",
  ],
  ["Psychology_Internship_Clinical_Psychology", "Psychology Internship (Clinical Psychology)"],
  ["PG_Diploma_in_Guidance_and_Counselling", "PG Diploma in Guidance & Counselling"],
  ["Counselling_Master_Course_Advanced", "Counselling Master Course- Advanced"],
  ["Counsellor_Entrepreneurship_Program", "Counsellor Entrepreneurship Program"],
  ["Diploma_in_Child_Psychology_and_Parenting", "Diploma in Child Psychology & Parenting"],
  ["Therapy_Master_Course", "Therapy Master Course"],
];

const PREFS = [
  "Upskilling",
  "Job/ Placement",
  "Promotion / Appraisal in existing role",
  "Improve your own capability of handling life situations.",
  "Creating social impact & give it back to the society",
  "Start your own venture",
];

const MAX_FILE = 2 * 1024 * 1024;
const ALPHA = "[A-Za-z ]+";
const FALLBACK_COUNTRIES: CountryLocationOption[] = [{ id: 101, name: "India", phonecode: "+91" }];

const FILE_LABELS: Record<string, string> = {
  passport_photo: "Passport Size Photograph",
  aadhar_card: "Aadhar Card",
  grad_marksheet: "Graduation Marksheet",
  diplomamarksheet: "Diploma/12th Marksheet",
  ten_marksheet: "10th Marksheet",
  signature: "Signature",
};

/** Today as yyyy-mm-dd in the visitor's time zone (for date inputs). */
function today(): string {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

/** Full years between a yyyy-mm-dd birth date and today; "" when not a valid past date. */
function ageFrom(dob: string): string {
  const b = new Date(dob);
  if (!dob || Number.isNaN(b.getTime())) return "";
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  if (now < new Date(now.getFullYear(), b.getMonth(), b.getDate())) age--;
  return age >= 0 && age < 120 ? String(age) : "";
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="adm-field">
      <span className="adm-label">
        {label} {required && <span style={{ color: "red" }}>*</span>}
      </span>
      {children}
    </label>
  );
}

function Input({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Field label={label} required={p.required}>
      <input className={p.type === "file" ? "adm-file" : "adm-input"} {...p} />
    </Field>
  );
}

function Select({
  label,
  name,
  options,
  placeholder,
  value,
  onChange,
  disabledValues,
}: {
  label: string;
  name: string;
  options: (string | [string, string])[];
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  /** Options shown greyed out, e.g. an expectation already picked in another preference. */
  disabledValues?: string[];
}) {
  const controlled = value !== undefined ? { value } : { defaultValue: "" };
  return (
    <Field label={label} required>
      <select
        className="adm-input adm-select"
        name={name}
        required
        {...controlled}
        onChange={onChange && ((e) => onChange(e.target.value))}
      >
        <option value="" disabled>
          {placeholder || `Select ${label}`}
        </option>
        {options.map((o) => {
          const [v, t] = Array.isArray(o) ? o : [o, o];
          return (
            <option key={v} value={v} disabled={disabledValues?.includes(v)}>
              {t}
            </option>
          );
        })}
      </select>
    </Field>
  );
}

/** `courses`: [slug, name] of the active courses in Admin → Courses. */
export default function AdmissionForm({ courses }: { courses: [string, string][] }) {
  const courseOptions = courses.length ? courses : FALLBACK_COURSES;
  const router = useRouter();
  const [countries, setCountries] = useState<CountryLocationOption[]>(FALLBACK_COUNTRIES);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Fields that update each other as the applicant types
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [dob, setDob] = useState("");
  const [prefs, setPrefs] = useState<string[]>(["", "", "", "", "", ""]);
  const [applicantName, setApplicantName] = useState<string | null>(null); // null = follow first + last name
  const [parentName, setParentName] = useState<string | null>(null); // null = follow father's name
  // Server and browser may be on different dates near midnight: those two inputs
  // carry suppressHydrationWarning.
  const [declarationDate, setDeclarationDate] = useState(today);
  const maxDate = today();

  useEffect(() => {
    getCountries()
      .then((list) => list.length && setCountries(list))
      .catch(() => {});
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);

    for (const [k, v] of fd) {
      if (v instanceof File && v.size > MAX_FILE) {
        return setError(`${FILE_LABELS[k] || k}: the file must be under 2 MB.`);
      }
    }
    const prefs = [1, 2, 3, 4, 5, 6].map((n) => fd.get(`preference${n}`));
    if (new Set(prefs).size !== prefs.length) {
      return setError("Please choose a different expectation for each preference.");
    }
    const course = courseOptions.find(([v]) => v === fd.get("course_refer"));
    fd.set("course_name", course ? course[1] : String(fd.get("course_refer") || ""));

    setBusy(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_ADMIN_API_URL || ""}/api/admissions/apply`,
        {
          method: "POST",
          body: fd,
        }
      );
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        router.push("/thank-you-for-addmission");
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

  const name = { required: true, pattern: ALPHA, maxLength: 150, title: "Only letters and spaces" };
  const lettersOnly = (v: string) => v.replace(/[^A-Za-z ]/g, "");
  const digitsOnly = (e: React.FormEvent<HTMLInputElement>) => {
    e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
  };

  return (
    <div className="contact-section" style={{ padding: "35px 0 70px", backgroundColor: "#ffffff" }}>
      <style>{`
        .adm-card {
          border-radius: 5px; box-shadow: 0 0 5px rgba(0,0,0,0.2); border: 0.5px solid black;
          background: #fff; padding: 35px 40px; width: 100%; margin: 0;
          font-family: 'Poppins', sans-serif; text-align: left; box-sizing: border-box;
        }
                .adm-card h4 {
          font-size: 18px; font-weight: 600; color: #07a64b; margin: 28px 0 14px;
          padding-bottom: 6px; border-bottom: 1px solid #e5e7eb;
        }
        .adm-intro { padding-left: 18px; font-size: 14px; line-height: 1.7; list-style: decimal; }
        .adm-intro a, .adm-terms a { color: #07a64b; word-break: break-all; }
        .adm-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px 22px; }
        @media (max-width: 991px) { .adm-grid { grid-template-columns: repeat(2, 1fr); } }
        .adm-field { display: block; margin: 0; }
        .adm-label { display: block; font-size: 14.5px; color: #333; margin-bottom: 8px; }
        .adm-input {
          width: 100%; height: 46px; border-radius: 5px; box-shadow: 0 0 5px rgba(0,0,0,0.3);
          border: 0.8px solid black; padding: 8px 14px; font-size: 14px; background: #fff;
          color: #212529; outline: none; box-sizing: border-box; font-family: inherit;
        }
        .adm-input::placeholder { color: #9aa0a6; }
        .adm-select:invalid { color: #9aa0a6; }
        .adm-select option { color: #212529; }
        .adm-select option:disabled { color: #b0b4b9; }
        .adm-select {
          appearance: none; -webkit-appearance: none; padding-right: 36px; cursor: pointer;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23333333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat; background-position: right 14px center;
        }
        .adm-file {
          width: 100%; height: 46px; border-radius: 5px; box-shadow: 0 0 5px rgba(0,0,0,0.3);
          border: 0.8px solid black; font-size: 14px; background: #fff; box-sizing: border-box;
          cursor: pointer; font-family: inherit;
        }
        .adm-file::file-selector-button {
          background: #eaedf1; border: none; border-right: 0.8px solid black; height: 100%;
          padding: 0 16px; margin-right: 14px; font-family: inherit; cursor: pointer;
        }
        .adm-check { display: flex; gap: 10px; align-items: flex-start; font-size: 13.5px; line-height: 1.6; }
        .adm-check input { margin-top: 5px; flex-shrink: 0; width: 16px; height: 16px; }
        .adm-terms { font-size: 13.5px; line-height: 1.7; padding-left: 18px; list-style: disc; margin: 12px 0 20px; }
        .adm-terms li { margin-bottom: 10px; }
        .adm-note { font-size: 14px; margin-bottom: 14px; }
        .adm-submit {
          background: #07a64b; border: 0.8px solid black; border-radius: 5px; color: #fff;
          box-shadow: 0 0 5px rgba(0,0,0,0.3); height: 50px; min-width: 190px; padding: 0 50px;
          font-size: 17px; font-weight: 700; cursor: pointer; font-family: inherit;
        }
        .adm-submit:hover:not(:disabled) { background: #057435; }
        .adm-submit:disabled { opacity: 0.7; cursor: not-allowed; }
        @media (max-width: 768px) {
          .adm-card { padding: 24px 18px; }
          .adm-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div style={{ width: "100%", padding: "0 clamp(16px, 3vw, 40px)", boxSizing: "border-box" }}>
        <form onSubmit={onSubmit} className="adm-card">
          <ol className="adm-intro">
            <li>
              Who are we? Watch Counsel India Journey:{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://drive.google.com/file/d/14yuzbQUk244oWaa7OYDZEs5CL2EHCBGU/view"
              >
                Watch video
              </a>
            </li>
            <li>
              Earn Financial Flexibility by Upskilling with Counsel India&apos;s Skill-Based
              Programs:{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.youtube.com/watch?v=nCaXPbPGI1Y"
              >
                https://www.youtube.com/watch?v=nCaXPbPGI1Y
              </a>
            </li>
            <li>
              Upskill karo, For your Career Growth - Counsel India x Sunny Hinduja!:{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.youtube.com/watch?v=rVvAMnZ7IsM&t=2s"
              >
                https://www.youtube.com/watch?v=rVvAMnZ7IsM&amp;t=2s
              </a>
            </li>
          </ol>

          <h4>Program Details</h4>
          <Select
            label="Course Referring For"
            name="course_refer"
            options={courseOptions}
            placeholder="Select the course you are enrolling in"
          />

          <h4>Personal Details</h4>
          <div className="adm-grid">
            <Input
              label="First Name"
              name="first_name"
              placeholder="e.g. Priya"
              value={firstName}
              onChange={(e) => setFirstName(lettersOnly(e.target.value))}
              {...name}
            />
            <Input
              label="Last Name"
              name="last_name"
              placeholder="e.g. Sharma"
              value={lastName}
              onChange={(e) => setLastName(lettersOnly(e.target.value))}
              {...name}
            />
            <Input
              label="Email"
              name="user_email"
              type="email"
              required
              maxLength={60}
              placeholder="e.g. priya.sharma@gmail.com"
            />
            <Input
              label="Phone Number"
              name="user_phone"
              type="tel"
              required
              maxLength={10}
              inputMode="numeric"
              pattern="[6-9][0-9]{9}"
              title="10-digit Indian mobile number"
              placeholder="10-digit mobile number"
              onInput={digitsOnly}
            />
            <Input
              label="Date of Birth"
              name="user_dob"
              type="date"
              required
              max={maxDate}
              suppressHydrationWarning
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
            <Input
              label="Age"
              name="user_age"
              readOnly
              value={ageFrom(dob)}
              placeholder="Filled from date of birth"
              title="Calculated from your date of birth"
              style={{ backgroundColor: "#f5f6f8" }}
            />
            <Input
              label="Academic Counsellor Name"
              name="academic_counselor_name"
              required
              placeholder="Name of your Counsel India counsellor"
            />
            <Select
              label="Gender"
              name="user_gender"
              options={["Male", "Female", "Other"]}
              placeholder="Select your gender"
            />
            <Input
              label="Occupation"
              name="occupation"
              required
              placeholder="e.g. Teacher, Student, HR Manager"
            />
            <Select
              label="Nationality"
              name="nationality"
              options={["Indian", "Other"]}
              placeholder="Select your nationality"
            />
            <Input
              label="Aadhar Card Number"
              name="user_aadhar_number"
              required
              maxLength={12}
              inputMode="numeric"
              pattern="[0-9]{12}"
              title="12 digits"
              placeholder="12-digit Aadhar number"
              onInput={digitsOnly}
            />
            <Select
              label="Category"
              name="category"
              options={["General", "SC", "ST", "OBC", "Do Not Disclose"]}
              placeholder="Select your category"
            />
          </div>

          <h4>Parent&apos;s Details</h4>
          <div className="adm-grid">
            <Input
              label="Father's Name"
              name="fathers_name"
              placeholder="Father's full name"
              value={fatherName}
              onChange={(e) => setFatherName(lettersOnly(e.target.value))}
              {...name}
            />
            <Input
              label="Mother's Name"
              name="mothers_name"
              placeholder="Mother's full name"
              onInput={(e) => (e.currentTarget.value = lettersOnly(e.currentTarget.value))}
              {...name}
            />
          </div>

          <h4>Permanent Address (as per Aadhar card)</h4>
          <div className="adm-grid">
            <Input
              label="House No./Flat No., Street name"
              name="permanent_address1"
              required
              placeholder="e.g. Flat 12B, MG Road"
            />
            <Input
              label="Sector/Colony, city"
              name="permanent_address2"
              placeholder="e.g. Sector 62, Noida"
            />
            <Input
              label="District"
              name="permanent_district"
              required
              placeholder="e.g. Gautam Buddh Nagar"
            />
            <Field label="Country with Country Code" required>
              <select
                className="adm-input adm-select"
                name="formCountry"
                required
                defaultValue="+91"
              >
                <option value="" disabled>
                  Select your country
                </option>
                {countries.map((c) => (
                  <option key={c.id} value={c.phonecode}>
                    {c.name} ({c.phonecode})
                  </option>
                ))}
              </select>
            </Field>
            <Input
              label="PIN Code"
              name="permanent_pincode"
              required
              maxLength={6}
              inputMode="numeric"
              pattern="[0-9]{6}"
              title="6-digit PIN code"
              placeholder="6-digit PIN code"
              onInput={digitsOnly}
            />
          </div>

          <h4>Expectations from the Course (Choose in Descending Order of Preference)</h4>
          <div className="adm-grid">
            {prefs.map((value, i) => (
              <Select
                key={i}
                label={`Preference ${i + 1}`}
                name={`preference${i + 1}`}
                options={PREFS}
                placeholder={i === 0 ? "Your top expectation" : `Your choice no. ${i + 1}`}
                value={value}
                onChange={(v) => setPrefs((p) => p.map((x, j) => (j === i ? v : x)))}
                disabledValues={prefs.filter((x, j) => x && j !== i)}
              />
            ))}
          </div>

          <h4>Upload Documents</h4>
          <p className="adm-note">
            <strong>
              Note: Either upload 12th Certificate or Diploma Certificate, Rest all the fields are
              mandatory. Images only, up to 2 MB each.
            </strong>
          </p>
          <div className="adm-grid">
            <Input
              label="Upload your recent Passport Size Photograph"
              name="passport_photo"
              type="file"
              accept="image/*"
              required
            />
            <Input
              label="Upload your Aadhar Card"
              name="aadhar_card"
              type="file"
              accept="image/*"
              required
            />
            <Input
              label="Upload your Graduation Marksheet"
              name="grad_marksheet"
              type="file"
              accept="image/*"
            />
            <Input
              label="Upload your Diploma/12th Marksheet"
              name="diplomamarksheet"
              type="file"
              accept="image/*"
              required
            />
            <Input
              label="Upload your 10th Marksheet"
              name="ten_marksheet"
              type="file"
              accept="image/*"
            />
          </div>

          <h4>Declaration</h4>
          <label className="adm-check">
            <input type="checkbox" name="declaration" value="1" required />
            <span>
              I CERTIFY THAT THE INFORMATION SUBMITTED BY ME IN SUPPORT OF THIS APPLICATION IS TRUE
              TO THE BEST OF MY KNOWLEDGE AND BELIEF. I UNDERSTAND THAT IN THE EVENT OF ANY
              INFORMATION BEING FOUND FALSE OR INCORRECT, MY ADMISSION IS LIABLE TO BE REJECTED /
              CANCELLED AT ANY STAGE OF THE PROGRAM. I UNDERTAKE TO ABIDE BY THE DISCIPLINARY RULES
              AND REGULATIONS OF THE INSTITUTE.
            </span>
          </label>

          <div className="adm-grid" style={{ marginTop: 18 }}>
            <Input
              label="Applicant Name"
              name="applicant_name"
              placeholder="Your full name"
              value={applicantName ?? `${firstName} ${lastName}`.trim()}
              onChange={(e) => setApplicantName(lettersOnly(e.target.value))}
              {...name}
            />
            <Input
              label="Parent Name"
              name="parent_name"
              placeholder="Parent's full name"
              value={parentName ?? fatherName}
              onChange={(e) => setParentName(lettersOnly(e.target.value))}
              {...name}
            />
            <Input
              label="Date"
              name="declaration_date"
              type="date"
              required
              value={declarationDate}
              suppressHydrationWarning
              onChange={(e) => setDeclarationDate(e.target.value)}
            />
          </div>

          <label className="adm-check" style={{ marginTop: 22 }}>
            <input type="checkbox" name="same_address2" value="1" required />
            <strong>I have read and accepted all the terms and policies below:</strong>
          </label>
          <ul className="adm-terms">
            <li>
              By submitting this form, I acknowledge and provide consent to Counsel India that
              classes will be conducted in English language only, and I am comfortable with this
              language approach for the duration of the course.
            </li>
            <li>
              (a) I hereby give consent to Counsel India to use/utilize my session recordings in any
              form, whether used in any communication or submitted by me during the course of
              association with Counsel India as a learner for its business purposes. Also, I agree
              to Counsel India and its representatives contacting me through call, SMS, email or
              WhatsApp even if I am registered under NDNC. I also agree that I have read and
              understood the Terms and Conditions, payments and refund policy and agree to abide by
              the same.
              <br />
              <br />
              (b) I hereby also agree to indemnify and hold harmless Counsel India, its officers,
              directors, employees, agents, affiliates, and representatives (collectively referred
              to as the &quot;Company&quot;) from any and all claims, demands, actions, damages,
              liabilities, costs, and expenses, including but not limited to legal fees, arising out
              of or in connection with any damage to reputation, harm on social media or any other
              medium, and false allegations made by me or any third party against the Company. I
              acknowledge that the Company has the right to take appropriate legal action to protect
              its reputation and interests in the event of any such claims or allegations. This
              indemnity shall survive the termination of my relationship with the Company.
              <br />
              <br />
              (c) Counseling Guidance and masters course and TMC Course : After successfully
              completing the final course, learners will receive their certification from both
              Council India and IOATH.
            </li>
            <li>
              I have read the <a href="/refund-policy">refund policy</a>,{" "}
              <a href="/academic-policy">academic Policy</a> and{" "}
              <a href="/terms-condition">terms &amp; conditions</a>; and accept the guidelines,
              terms, and processes mentioned in the same.
            </li>
          </ul>

          <div className="adm-grid">
            <Input
              label="Upload your Signature"
              name="signature"
              type="file"
              accept="image/*"
              required
            />
          </div>

          <FormSubmitError message={error} />
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button type="submit" className="adm-submit" disabled={busy}>
              {busy ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
