/** Vision & Mission: same markup as the old About Us page, styled by style.css. */
export default function AboutVisionMission() {
  return (
    <div className="academics-section bg-color-05 section-padding-01 scene">
      <div className="container custom-container">
        <div
          className="section-title text-center"
          data-aos="fade-up"
          data-aos-duration="1000"
        ></div>
        <div className="row g-6">
          <div className="col-md-2"></div>
          <div className="col-md-4">
            <div className="academics-item text-center" data-aos="fade-up" data-aos-duration="1000">
              <a href="javascript:void(0)" className="academics-item__link">
                <div className="academics-item__image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/common/vision.jpg" alt="University" width={370} height={269} />
                  <h3 className="academics-item__title">Vision</h3>
                </div>
                <div className="academics-item__description">
                  <p>To make &ldquo;Har Ghar Counselor&rdquo; a reality.</p>
                </div>
              </a>
            </div>
          </div>
          <div className="col-md-4">
            <div className="academics-item text-center" data-aos="fade-up" data-aos-duration="1000">
              <a href="javascript:void(0)" className="academics-item__link">
                <div className="academics-item__image">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/common/mission.jpg" alt="University" width={370} height={269} />
                  <h3 className="academics-item__title">Mission</h3>
                </div>
                <div className="academics-item__description">
                  <p>
                    To provide practical psychology education and counseling skills, empowering at
                    least one person in every home.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
