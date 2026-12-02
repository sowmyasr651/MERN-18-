import { useState } from 'react';
import { menu } from './data.js';
import FoodCard from './FoodCard.jsx';
import Cart from './Cart.jsx';

const categories = ['All', ...new Set(menu.map((m) => m.category))];

export default function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState('All');

  const addToCart = (item) => {
    const exists = cart.find((c) => c.id === item.id);
    if (exists) {
      setCart(cart.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => setCart(cart.filter((c) => c.id !== id));
  const visible = category === 'All' ? menu : menu.filter((m) => m.category === category);

  return (
    <>
      <nav className="navbar navbar-dark bg-danger px-3">
        <span className="navbar-brand">FoodGo</span>
        <span className="text-white">Cart: {cart.reduce((n, c) => n + c.qty, 0)}</span>
      </nav>

      <div className="container mt-4">
        <div className="mb-3 d-flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              className={`btn ${category === c ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="row g-3">
          <div className="col-12 col-lg-8">
            <div className="row g-3">
              {visible.map((item) => (
                <div key={item.id} className="col-12 col-sm-6">
                  <FoodCard item={item} onAdd={addToCart} />
                </div>
              ))}
            </div>
          </div>
          <div className="col-12 col-lg-4">
            <Cart cart={cart} onRemove={removeFromCart} />
          </div>
        </div>
      </div>
    </>
  );
}
