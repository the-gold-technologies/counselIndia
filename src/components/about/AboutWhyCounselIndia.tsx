import { WHY_PILLARS } from "./data/aboutData";

/** "Why Counsel India": same markup as the old About Us page, styled by style.css. */
export default function AboutWhyCounselIndia() {
  return (
    <div className="campus-section section-padding-01 about-why">
      <div className="container custom-container">
        <div className="row">
          <div className="col-md-12">
            <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
              <h2 className="section-title__title-03">
                <mark>Why</mark> Counsel India
              </h2>
            </div>
          </div>
        </div>
        <div className="campus-wrapper scene">
          <div className="campus">
            <div className="row gy-6 align-items-center">
              <div className="col-md-12">
                <div className="campus-widget">
                  {WHY_PILLARS.map((pillar) => (
                    <div
                      key={pillar.id}
                      className="campus-widget-item"
                      data-aos="fade-up"
                      data-aos-duration="1000"
                    >
                      <div className="campus-widget-item__icon">
                        <i className={pillar.icon}></i>
                      </div>
                      <div className="campus-widget-item__content">
                        <h3 className="campus-widget-item__title">
                          <a>{pillar.title}</a>
                        </h3>
                        <p>{pillar.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
