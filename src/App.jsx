import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookCollection from './components/BookCollection';
import FeaturedSection from './components/FeaturedSection';
import HoldStill from './components/HoldStill';
import Footer from './components/Footer';
import { books } from './data/books';
import './App.css';

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (book) => setCart((prev) => [...prev, book]);

  return (
    <>
      <Header cartCount={cart.length} />
      <main>
        <Hero />
        <BookCollection books={books} onAddToCart={addToCart} />
        <FeaturedSection />
        <HoldStill />
      </main>
      <Footer />
    </>
  );
}