export default function FeaturedSection() {
  return (
    <section className="featured container">
      <div className="featured-text">
        <h2 className="featured-title">Featured Books for Thoughtful Living</h2>
        <p className="featured-desc">
          Discover a carefully selected collection of inspiring books about personal growth,
          creativity, nature, and the quiet moments that shape everyday life. Each title combines
          thoughtful writing with elegant botanical design, making these books meaningful reads
          and beautiful additions to any home library.
        </p>
        <h3 className="featured-subtitle">The Quiet Season</h3>
        <p className="featured-author">By Maya Ellison</p>
      </div>
      <img className="featured-image" src="/images/book-7.png" alt="Featured books" />
    </section>
  );
}