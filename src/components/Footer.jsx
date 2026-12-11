import { footerColumns } from '../data/books';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <img className="footer-logo" src="/images/logo.png" alt="Book Store" />
        <div className="footer-grid">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              {col.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}