"use client";
import React, { useState } from "react";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { submitLead } from "@/services/leadService";

const COUNTRIES = [
  { name: "Please Select Country", code: "" },
  { name: "India (+91)", code: "+91" },
  { name: "United States (+1)", code: "+1" },
  { name: "United Kingdom (+44)", code: "+44" },
  { name: "United Arab Emirates (+971)", code: "+971" },
  { name: "Canada (+1)", code: "+1" },
  { name: "Australia (+61)", code: "+61" },
  { name: "Singapore (+65)", code: "+65" },
  { name: "Malaysia (+60)", code: "+60" },
  { name: "Germany (+49)", code: "+49" },
  { name: "New Zealand (+64)", code: "+64" },
  { name: "Saudi Arabia (+966)", code: "+966" },
  { name: "Qatar (+974)", code: "+974" },
  { name: "Oman (+968)", code: "+968" },
  { name: "Kuwait (+965)", code: "+965" },
  { name: "Other", code: "" },
];

const INDIAN_STATES = [
  "Please Select State",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Other",
];

const MAJOR_CITIES: Record<string, string[]> = {
  Delhi: ["New Delhi", "North Delhi", "South Delhi", "West Delhi", "East Delhi", "Other"],
  "Uttar Pradesh": [
    "Noida",
    "Greater Noida",
    "Ghaziabad",
    "Lucknow",
    "Kanpur",
    "Varanasi",
    "Agra",
    "Prayagraj",
    "Meerut",
    "Bareilly",
    "Other",
  ],
  Maharashtra: [
    "Mumbai",
    "Pune",
    "Nagpur",
    "Thane",
    "Nashik",
    "Aurangabad",
    "Navi Mumbai",
    "Other",
  ],
  Karnataka: ["Bengaluru", "Mysuru", "Hubli", "Mangaluru", "Belagavi", "Other"],
  Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Karnal", "Hisar", "Other"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Other"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri", "Other"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Other"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Other"],
  Punjab: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Other"],
  Bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia", "Other"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Other"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Other"],
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: "50px",
  padding: "0 16px",
  border: "0.8px solid black",
  borderRadius: "5px",
  boxShadow: "0px 0px 5px rgba(0, 0, 0, 0.3)",
  fontSize: "14px",
  color: "#212529",
  backgroundColor: "#ffffff",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "'Poppins', sans-serif",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "14px",
  fontWeight: 500,
  color: "#212529",
  marginBottom: "8px",
  fontFamily: "'Poppins', sans-serif",
};

export default function ContactUsView() {
  const { settings } = useSiteSettings();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    mobile: "",
    state: "",
    city: "",
    hearabout: "",
    message: "",
    agree: false,
  });

  const [isMapOpen, setIsMapOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const citiesForState =
    formData.state && MAJOR_CITIES[formData.state]
      ? MAJOR_CITIES[formData.state]
      : ["Please Select City", "Other"];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (name === "mobile") {
      const cleaned = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: cleaned }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nameTrimmed = formData.name.trim();
    const emailTrimmed = formData.email.trim();
    const mobileTrimmed = formData.mobile.trim();

    if (!nameTrimmed) {
      setErrorMsg("Please enter your name.");
      return;
    }
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    const indianMobileRegex = /^[6-9]\d{9}$/;
    if (!indianMobileRegex.test(mobileTrimmed)) {
      setErrorMsg("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
      return;
    }
    if (!formData.agree) {
      setErrorMsg("You must agree to our Terms & Conditions and Privacy Policy.");
      return;
    }

    setErrorMsg("");
    const res = await submitLead({
      category: "contact-us",
      name: formData.name.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      countryCode: formData.country,
      state: formData.state,
      city: formData.city,
      hearFrom: formData.hearabout,
      message: formData.message,
      medium: "Website Contact Us",
      source: "Contact Us Page",
    });
    if (!res.success) {
      setErrorMsg(
        res.error || "Something went wrong while submitting your details. Please try again."
      );
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="main-wrapper" style={{ backgroundColor: "#ffffff" }}>
      {/* Page Banner Section Start */}
      <div
        className="page-banner bg-color-04"
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "41px 0 53px",
          backgroundColor: "#f8f8f8",
        }}
      >
        <div className="page-banner__wrapper">
          <div className="page-banner__shape-01" />
          <div className="page-banner__shape-02" />
          <div className="page-banner__shape-03" />

          <div
            className="container custom-container"
            style={{ maxWidth: "1170px", margin: "0 auto", padding: "0 16px" }}
          >
            {/* Page Banner Caption Start */}
            <div
              className="page-banner__caption-02"
              style={{ padding: "8px 0 16px", textAlign: "left" }}
            >
              <h2
                className="page-banner__main-title-02"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "38px",
                  fontWeight: 700,
                  color: "#07a64b",
                  lineHeight: 1.2,
                  margin: 0,
                  textAlign: "left",
                }}
              >
                Contact Us
              </h2>
            </div>
            {/* Page Banner Caption End */}
          </div>
        </div>
      </div>
      {/* Page Banner Section End */}

      {/* Hero Panoramic Image */}
      <div className="hero-img-contact-us" style={{ width: "100%", lineHeight: 0 }}>
        <img
          src="https://counselindiastudymaterial.s3.ap-south-1.amazonaws.com/media/CI_Full_team.png"
          alt="Counsel India Team"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      {/* Contact Section Start */}
      <div className="contact-section" style={{ padding: "45px 0 70px" }}>
        <div
          className="container custom-container"
          style={{ maxWidth: "1170px", margin: "0 auto", padding: "0 16px" }}
        >
          {/* Section Heading & Subtitle */}
          <div
            className="contact-title text-center"
            style={{ textAlign: "center", marginBottom: "40px" }}
          >
            <h2
              className="contact-title__title"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "34px",
                fontWeight: 700,
                color: "#1e293b",
                marginBottom: "12px",
                lineHeight: 1.3,
              }}
            >
              We&apos;re always eager to hear from you!
            </h2>
            <p
              style={{
                fontSize: "15px",
                fontWeight: 400,
                color: "#5d5d5d",
                fontFamily: "'Poppins', sans-serif",
                maxWidth: "780px",
                margin: "0 auto",
                lineHeight: "1.7",
              }}
            >
              If you have any questions or need help, please fill in the details below and our
              Success Manager will get in touch with you within 24 Hours.
            </p>
          </div>

          {/* Office Cards Grid (Left-aligned 50% width on desktop) */}
          <div className="main-container" style={{ marginBottom: "45px" }}>
            <style>{`
              @media (max-width: 600px) {
                .office-card {
                  flex-direction: column !important;
                  height: auto !important;
                  max-width: 100% !important;
                }
                .office-card-img {
                  width: 100% !important;
                  height: 200px !important;
                }
                .office-card-title {
                  white-space: normal !important;
                }
              }
            `}</style>
            <div
              className="grid-container"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px",
                justifyContent: "flex-start",
              }}
            >
              {/* Noida Head Office Card */}
              <div
                className="office-card"
                style={{
                  width: "100%",
                  maxWidth: "580px",
                  height: "260px",
                  border: "1px solid #cccccc",
                  borderRadius: "16px",
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "stretch",
                  boxShadow: "none",
                }}
              >
                {/* Left Photo (Flush to edges with rounded left corners) */}
                <div
                  className="office-card-img"
                  style={{
                    width: "230px",
                    minWidth: "230px",
                    height: "100%",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src="https://counselindiastudymaterial.s3.ap-south-1.amazonaws.com/mastergalaxyimages/office_gate.webp?auto=compress&cs=tinysrgb&h=750&w=1260"
                    alt="Counsel India Noida Head Office"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      borderTopLeftRadius: "15px",
                      borderBottomLeftRadius: "15px",
                    }}
                  />
                </div>

                {/* Right Content */}
                <div
                  style={{
                    flex: 1,
                    padding: "24px 26px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    backgroundColor: "#ffffff",
                    textAlign: "left",
                  }}
                >
                  <h5
                    className="office-card-title"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "#212529",
                      margin: "0 0 12px 0",
                      lineHeight: 1.3,
                      whiteSpace: "nowrap",
                      textAlign: "left",
                    }}
                  >
                    <span style={{ color: "#07a64b" }}>Counselindia </span>: Noida Head Office
                  </h5>

                  <p
                    style={{
                      margin: "0 0 18px 0",
                      fontSize: "14px",
                      color: "#212529",
                      fontFamily: "'Poppins', sans-serif",
                      lineHeight: "1.6",
                      textAlign: "left",
                      whiteSpace: "pre-line",
                    }}
                  >
                    <span style={{ fontWeight: 700, color: "#212529" }}>Address:</span>{" "}
                    {settings.contactUsHeadOffice}
                  </p>

                  <div>
                    <button
                      type="button"
                      onClick={() => setIsMapOpen(true)}
                      style={{
                        width: "155px",
                        height: "46px",
                        borderRadius: "10px",
                        backgroundImage:
                          "url('https://counselindiastudymaterial.s3.ap-south-1.amazonaws.com/images/Button_1.svg')",
                        backgroundSize: "100% 100%",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                        backgroundColor: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: 0,
                        display: "block",
                      }}
                      aria-label="View Location on Google Maps"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Box (Full Container Width matching PHP) */}
          <div
            className="contact-form section-padding-01 custom-border"
            style={{
              padding: "45px 50px",
              marginTop: "40px",
              marginBottom: "30px",
              border: "0.8px solid black",
              borderRadius: "5px",
              boxShadow: "0px 0px 5px rgba(0, 0, 0, 0.3)",
              backgroundColor: "#ffffff",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <div
              className="section-title text-center"
              style={{ textAlign: "center", marginBottom: "35px" }}
            >
              <h2
                className="section-title__title"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "30px",
                  fontWeight: 700,
                  color: "#1e293b",
                  lineHeight: 1.35,
                  margin: 0,
                }}
              >
                Fill the form below so we can get to know you and your needs better.
              </h2>
            </div>

            {submitted ? (
              <div
                style={{
                  padding: "30px",
                  backgroundColor: "#f0fdf4",
                  border: "1px solid #86efac",
                  borderRadius: "8px",
                  textAlign: "center",
                  color: "#166534",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>✓</div>
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: 700,
                    marginBottom: "8px",
                    color: "#166534",
                  }}
                >
                  Thank you for reaching out!
                </h3>
                <p style={{ margin: 0, fontSize: "14px" }}>
                  Our Success Manager has received your details and will get in touch with you
                  within 24 Hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      country: "",
                      mobile: "",
                      state: "",
                      city: "",
                      hearabout: "",
                      message: "",
                      agree: false,
                    });
                  }}
                  style={{
                    marginTop: "20px",
                    backgroundColor: "#07a64b",
                    color: "#ffffff",
                    padding: "10px 24px",
                    borderRadius: "5px",
                    border: "none",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {errorMsg && (
                  <div
                    style={{
                      padding: "12px 16px",
                      backgroundColor: "#fef2f2",
                      border: "1px solid #fca5a5",
                      color: "#b91c1c",
                      borderRadius: "5px",
                      marginBottom: "20px",
                      fontSize: "14px",
                    }}
                  >
                    {errorMsg}
                  </div>
                )}

                <div
                  className="row gy-4"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "24px 30px",
                  }}
                >
                  {/* Name */}
                  <div>
                    <label style={labelStyle}>Enter Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      style={inputStyle}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label style={labelStyle}>Enter Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      style={inputStyle}
                      placeholder="Email"
                      required
                    />
                  </div>

                  {/* Country with Code */}
                  <div>
                    <label style={labelStyle}>
                      Select Country With Country Code
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        color: formData.country ? "#212529" : "#6c757d",
                      }}
                      required
                    >
                      {COUNTRIES.map((c, idx) => (
                        <option key={idx} value={c.code || c.name} style={{ color: "#212529" }}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Mobile */}
                  <div>
                    <label style={labelStyle}>
                      Enter Your Mobile<span style={{ color: "red" }}>*</span>
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      maxLength={10}
                      inputMode="numeric"
                      pattern="[6-9][0-9]{9}"
                      value={formData.mobile}
                      onChange={handleChange}
                      style={inputStyle}
                      placeholder="Contact Number (10 digits)"
                      required
                    />
                  </div>

                  {/* State */}
                  <div>
                    <label style={labelStyle}>
                      Select State<span style={{ color: "red" }}>*</span>
                    </label>
                    <select
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        color: formData.state ? "#212529" : "#6c757d",
                      }}
                      required
                    >
                      {INDIAN_STATES.map((st, idx) => (
                        <option key={idx} value={idx === 0 ? "" : st} style={{ color: "#212529" }}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* City */}
                  <div>
                    <label style={labelStyle}>
                      Select City<span style={{ color: "red" }}>*</span>
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        color: formData.city ? "#212529" : "#6c757d",
                      }}
                      required
                    >
                      {citiesForState.map((ct, idx) => (
                        <option key={idx} value={idx === 0 ? "" : ct} style={{ color: "#212529" }}>
                          {ct}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* How did you hear about us */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>
                      Select How You Hear About Us
                      <span style={{ color: "red" }}>*</span>
                    </label>
                    <select
                      name="hearabout"
                      value={formData.hearabout}
                      onChange={handleChange}
                      style={{
                        ...inputStyle,
                        color: formData.hearabout ? "#212529" : "#6c757d",
                      }}
                      required
                    >
                      <option value="" style={{ color: "#6c757d" }}>
                        How did you hear about us.
                      </option>
                      <option value="Google">Google</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Instagram">Instagram</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Blogs">Blogs</option>
                      <option value="Email">Email</option>
                      <option value="Whatsapp">Whatsapp</option>
                      <option value="reference">Reference</option>
                      <option value="YouTube">YouTube</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div style={{ gridColumn: "1 / -1" }}>
                    <label style={labelStyle}>Enter Your Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Purpose of Enquiry"
                      style={{
                        ...inputStyle,
                        height: "110px",
                        padding: "12px 16px",
                        resize: "vertical",
                      }}
                      required
                    />
                  </div>

                  {/* Terms and Conditions Checkbox */}
                  <div style={{ gridColumn: "1 / -1", marginTop: "4px" }}>
                    <label
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "14px",
                        color: "#212529",
                        cursor: "pointer",
                        lineHeight: 1.5,
                        fontFamily: "'Poppins', sans-serif",
                      }}
                    >
                      <input
                        type="checkbox"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        style={{
                          accentColor: "#07a64b",
                          width: "18px",
                          height: "18px",
                          cursor: "pointer",
                          borderRadius: "3px",
                          flexShrink: 0,
                        }}
                        required
                      />
                      <span>
                        By submitting this form, I agree to Counsel India&apos;s{" "}
                        <a
                          href="/terms-and-conditions"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "#07a64b",
                            fontWeight: 500,
                            textDecoration: "none",
                          }}
                        >
                          Terms &amp; Conditions
                        </a>{" "}
                        and{" "}
                        <a
                          href="/privacy-policy"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "#07a64b",
                            fontWeight: 500,
                            textDecoration: "none",
                          }}
                        >
                          Privacy Policy.
                        </a>{" "}
                        <span style={{ color: "red" }}>*</span>
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div
                    style={{
                      gridColumn: "1 / -1",
                      textAlign: "center",
                      marginTop: "22px",
                    }}
                  >
                    <button
                      type="submit"
                      className="btn btn-primary btn-hover-secondary btn-submit"
                      style={{
                        backgroundColor: "#07a64b",
                        border: "0.8px solid black",
                        borderRadius: "5px",
                        boxShadow: "0px 0px 5px rgba(0, 0, 0, 0.3)",
                        color: "#ffffff",
                        height: "50px",
                        lineHeight: 1,
                        padding: "0 55px",
                        fontSize: "18px",
                        fontWeight: 700,
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "'Poppins', sans-serif",
                        transition: "all 0.25s ease",
                        boxSizing: "border-box",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = "#068f40";
                        e.currentTarget.style.color = "#ffffff";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "#07a64b";
                        e.currentTarget.style.color = "#ffffff";
                      }}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Google Maps Modal */}
      {isMapOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.65)",
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px 16px",
          }}
          onClick={() => setIsMapOpen(false)}
        >
          <div
            className="modal-content-g-map"
            style={{
              position: "relative",
              width: "90%",
              maxWidth: "750px",
              backgroundColor: "#ffffff",
              padding: "12px",
              borderRadius: "8px",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "4px 8px 10px",
              }}
            >
              <h4
                style={{
                  margin: 0,
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#212529",
                  fontFamily: "'Poppins', sans-serif",
                }}
              >
                Counsel India - Noida Head Office
              </h4>
              <button
                type="button"
                onClick={() => setIsMapOpen(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "24px",
                  lineHeight: 1,
                  cursor: "pointer",
                  color: "#6b7280",
                }}
                aria-label="Close map"
              >
                &times;
              </button>
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3002.937762264824!2d77.34641049999999!3d28.541263599999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce79eca146be1%3A0x198f74774c6dbd0f!2sE%20SQUARE%2C%20C2%2C%20Sector%2096%2C%20Noida%2C%20Uttar%20Pradesh%20201301!5e1!3m2!1sen!2sin!4v1750312751822!5m2!1sen!2sin"
              width="100%"
              height="420"
              style={{ border: 0, borderRadius: "6px", display: "block" }}
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      )}
    </div>
  );
}
