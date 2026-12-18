/**
 * Thank-you pages, with the same markup and classes as the old website so they look the same.
 * Classes come from /assets/css/style.css (loaded in the root layout).
 */

export const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/GVe7eiTWceVGcxmwz0hMqp";
export const CHATBOT_URL = "https://www.chatbase.co/chatbot-iframe/QWhM5Z9x2lO-lgQkpJ5Q3";

/**
 * Old /successful and /index.php/thanksu: green check icon, title and message.
 * Both have the page banner on top; only /thanksu shows a title in it (`bannerTitle`).
 */
export function ThankYouSubmitted({ title, bannerTitle }: { title: string; bannerTitle?: string }) {
  return (
    <>
      <div className="page-banner bg-color-04">
        <div className="page-banner__wrapper">
          <div className="page-banner__shape-01"></div>
          <div className="page-banner__shape-02"></div>
          <div className="page-banner__shape-03"></div>
          <div className="container">
            {/* Empty breadcrumb, kept because it gives the old banner its height */}
            <div className="page-breadcrumb">
              <ul className="breadcrumb">
                <li className="breadcrumb-item">
                  <a href="#"></a>
                </li>
                <li className="breadcrumb-item">
                  <a href="#"></a>
                </li>
                <li className="breadcrumb-item active"></li>
              </ul>
            </div>
            {bannerTitle && (
              <div className="page-banner__caption-02">
                <h2 className="page-banner__main-title-02">{bannerTitle}</h2>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="contact-section">
        <div className="container custom-container">
          <div
            className="contact-title text-center section-padding-02"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <h1 className="mb-3">
              {" "}
              <i className="fas fa-check-circle font-size-100 primary-text-color"></i>
            </h1>
            <h2 className="contact-title__title"> {title}</h2>
            <p>Thank you for contacting us. Our executive will get back to you very soon!</p>
          </div>
          <br />
          <br />
          <br />
          <br />
        </div>
      </div>
    </>
  );
}

/**
 * Old /thank-you-course and /index.php/thank-you-for-refer: image on the left, the call-back
 * message and two buttons on the right. Pass `message` to replace the call-back message.
 */
export function ThankYouCallback({
  title,
  message,
  buttons,
}: {
  title?: string;
  message?: React.ReactNode;
  buttons: { label: string; href: string }[];
}) {
  return (
    <div className="contact-section ">
      <style>{`
        .thankyou { font-size: 62px; }
        .section-thankyou { padding-top: 60px; padding-bottom: 60px; }
        .thank img { width: 100%; }
        .interest { font-size: 16px; margin-bottom: 1rem; } /* Bootstrap default, reset by Tailwind */
      `}</style>
      <div className="edumall-box-section section-thankyou">
        <div className="container custom-container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="thank" data-aos="fade-up" data-aos-duration="1000">
                <img src="/common/contact.png" alt="Thank you" />
              </div>
            </div>
            <div className="col-lg-1"></div>
            <div className="col-lg-6">
              <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
                {title && <h2 className="thankyou">{title}</h2>}
                <p className="interest mt-3">
                  {message ?? (
                    <>
                      Our counselor will contact you between 11:00 AM and 7:00 PM during working
                      hours.
                      <br />
                      These are life-transforming conversations designed to support your personal
                      growth and development. We highly encourage you to attend the call.
                      <br />
                      If you are unavailable at the time of the call, kindly answer within 30
                      seconds and inform the counselor of your preferred time for rescheduling.{" "}
                    </>
                  )}
                </p>
                {buttons.map((b) => (
                  <span key={b.href}>
                    <a className="btn btn-primary btn-hover-primary" href={b.href}>
                      {b.label}
                    </a>{" "}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
