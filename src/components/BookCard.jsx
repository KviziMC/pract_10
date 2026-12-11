import Price from './ui/Price';
import Button from './ui/Button';

export default function BookCard({ book, onAddToCart }) {
  return (
    <article className="book-card">
      <img className="book-card-image" src={book.image} alt={book.title} />
      <h3 className="book-card-title">{book.title}</h3>
      <Price oldPrice={book.oldPrice} price={book.price} />
      <Button variant="small" onClick={() => onAddToCart(book)}>
        Add to cart
      </Button>
    </article>
  );
}