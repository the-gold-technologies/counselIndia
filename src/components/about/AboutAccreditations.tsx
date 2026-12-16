import { ACCREDITATIONS } from "./data/aboutData";

/** Accreditations: same markup as the old About Us page, styled by style.css. */
export default function AboutAccreditations() {
  return (
    <div className="container">
      <div className="section-title" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="section-title__title">
          <mark>Accreditations</mark>
        </h2>
      </div>
      <style>{`
        .accreditation .categories-item__link {
          border-top: 5px solid #07a64b;
          background-color: #E7F6ED;
          border-left: none;
        }
        .accreditation .categories-item {
          margin-bottom: 30px;
        }
      `}</style>
      <div className="row accreditation justify-content-center">
        {ACCREDITATIONS.map((item) => (
          <div key={item.id} className="col-xl-3 col-lg-4 col-sm-6">
            <div className="categories-item" data-aos="fade-up" data-aos-duration="1000">
              <div className="categories-item__link">
                <div className="categories-item__info">
                  <h3 className="categories-item__name">{item.title}</h3>
                  <p className="categories-item-02__description">{item.number}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
