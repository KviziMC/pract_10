import Price from './ui/Price';

export default function HoldStill() {
  return (
    <section className="hold-still container">
      <img className="hold-still-image" src="/images/book-8.png" alt="Hold Still" />
      <div className="hold-still-text">
        <h2 className="hold-still-title">Hold Still</h2>
        <p className="hold-still-author">By Jonah Reeves</p>
        <p className="hold-still-desc">
          Through short essays and personal observations, Hold Still invites readers to pause,
          breathe, and become more present. This thoughtful collection is ideal for anyone looking
          for calm, clarity, and a more intentional approach to daily life.
        </p>
        <p className="hold-still-genre"><strong>Genre:</strong> Essays & Reflections</p>
        <div><strong>Price:</strong>$26.00</div>
      </div>
    </section>
  );
}