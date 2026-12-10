import { SUITE_STRIP_PHOTOS } from "../data/photos";
import { Link } from "react-router-dom";

// Optionally export a dedicated SUITES_HERO_PHOTO from ../data/photos
const HERO_PHOTO = SUITE_STRIP_PHOTOS[2];

export default function SuitesSection2({ suiteCountWord }) {
  return (
    <section
      className="suites-screen"
      id="suites"
      aria-label="Suites Experience"
    >
      <img
        className="suites-screen-bg"
        src={HERO_PHOTO}
        alt="Hima suite with a view of Mount Batur"
      />
      <div className="suites-screen-shade" aria-hidden="true" />

      <Link to="/suites" className="pill-btn suites-screen-cta">
        Book Now
      </Link>

      <div className="suites-screen-head">
        <div className="eyebrow-num">
          <span className="num">03</span> / The Suites
        </div>
        <h2 className="serif">
          Stay Romantic
          <br />
          the clouds.
        </h2>
        <p>
          {suiteCountWord} private suites surrounded by the quiet beauty of
          Kintamani.
        </p>
      </div>
    </section>
  );
}