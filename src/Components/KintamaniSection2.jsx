import { BEAUTY_PHOTOS } from "../data/photos";

const HERO_PHOTO = BEAUTY_PHOTOS.left; // Use the left photo from BEAUTY_PHOTOS for the Kintamani section

export default function KintamaniSection2() {
  return (
    <section
      className="kintamani-screen"
      id="kintamani"
      aria-label="The Beauty of Kintamani"
    >
      <img
        className="kintamani-bg"
        src={HERO_PHOTO}
        alt="A couple celebrating their wedding above the Kintamani highlands"
      />
      <div className="kintamani-shade" aria-hidden="true" />

      <div className="kintamani-caption">
        <div className="eyebrow-num">The Beauty of Kintamani</div>
        <h2 className="serif">Wake up, dine and gather</h2>
        <p>Surrounded by the natural beauty of Bali's highlands.</p>
      </div>
    </section>
  );
}