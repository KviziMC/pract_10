export default function Price({ oldPrice, price }) {
  return (
    <div className="price">
      {oldPrice && <span className="price-old">${oldPrice.toFixed(2)}</span>}
      <span className="price-current">${price.toFixed(2)}</span>
    </div>
  );
}