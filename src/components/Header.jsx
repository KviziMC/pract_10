import { navLinks } from '../data/books';

export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <img src="/images/logo.png"/>
        </div>
        <nav className="nav">
          {navLinks.map((link) => (
            <a key={link} href="#">{link}</a>
          ))}
        </nav>
        <div className="cart">
          🛒<span className="cart-count">{cartCount}</span>
        </div>
      </div>
    </header>
  );
}