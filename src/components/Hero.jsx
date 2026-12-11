import Button from './ui/Button';

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-text">
        <p className="hero-eyebrow">Over 4000 Amazon Reviews</p>
        <h1 className="hero-title">Best <br></br> selling <br></br> book</h1>
        <p className="hero-subtitle">
          Our bookstore is a welcoming place for <br></br> readers, writers, and curious minds.
        </p>
        <Button>View more</Button>
      </div>
      <div className="hero-image">
        <img src="/images/two-new-books-wrappers-4.jpg" alt="Everything Inside You" />
      </div>
    </section>
  );
}