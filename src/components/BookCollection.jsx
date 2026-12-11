import BookCard from './BookCard';

export default function BookCollection({ books, onAddToCart }) {
  return (
    <section className="collection">
      <div className="container">
        <p className="section-label">Book Collection</p>
        <h2 className="section-title">My Books</h2>
        <div className="collection-grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}