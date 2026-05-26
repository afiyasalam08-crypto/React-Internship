import React, { useState } from "react";
import "./App.css";

export default function App() {
  const groceryItems = [
    {
      id: 1,
      name: "Fresh Apples",
      category: "Fruits",
      price: 2.99,
      img: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    },
    {
  id: 2,
  name: "Organic Bananas",
  category: "Fruits",
  price: 1.49,
  img: "https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=800&q=80",
},
{
  id: 3,
  name: "Carrots",
  category: "Vegetables",
  price: 0.99,
  img: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=800&q=80",
},
    {
      id: 4,
      name: "Broccoli",
      category: "Vegetables",
      price: 1.79,
      img: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc",
    },
    {
      id: 5,
      name: "Tomatoes",
      category: "Vegetables",
      price: 2.49,
      img: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337",
    },
    {
      id: 6,
      name: "Potatoes",
      category: "Vegetables",
      price: 1.29,
      img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655",
    },
  ];

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const total = cart
    .reduce((acc, item) => acc + item.price * item.qty, 0)
    .toFixed(2);

  const filteredProducts = groceryItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="container header-content">
          <h1 className="logo">🛒 Grocery Mart</h1>
          <nav className="nav-links">
            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">Categories</a>
            <a href="#">Contact</a>
          </nav>

          <div className="cart-badge">
            Cart ({cart.reduce((a, b) => a + b.qty, 0)})
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="container hero-content">
          <div>
            <h2>Fresh Groceries Delivered Fast</h2>
            <p>
              Shop organic fruits and vegetables directly from trusted farms.
            </p>

            <button className="primary-btn">
              Start Shopping
            </button>
          </div>
        </div>
      </section>

      {/* SEARCH & FILTER */}
      <section className="container filters">
        <input
          type="text"
          placeholder="Search groceries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Fruits</option>
          <option>Vegetables</option>
        </select>
      </section>

      {/* MAIN CONTENT */}
      <main className="container main-layout">
        {/* PRODUCTS */}
        <div className="products-grid">
          {filteredProducts.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.img} alt={item.name} />

              <div className="product-info">
                <span className="category-tag">
                  {item.category}
                </span>

                <h3>{item.name}</h3>

                <p className="price">
                  ${item.price.toFixed(2)}
                </p>

                <button
                  className="primary-btn"
                  onClick={() => addToCart(item)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CART */}
        <aside className="cart-sidebar">
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p className="empty-cart">
              Your cart is empty.
            </p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.img} alt={item.name} />

                    <div className="cart-details">
                      <h4>{item.name}</h4>

                      <p>
                        ${(item.price * item.qty).toFixed(2)}
                      </p>

                      <div className="qty-controls">
                        <button
                          onClick={() =>
                            decreaseQty(item.id)
                          }
                        >
                          -
                        </button>

                        <span>{item.qty}</span>

                        <button
                          onClick={() =>
                            increaseQty(item.id)
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <h3>Total: ${total}</h3>

                <button className="checkout-btn">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </aside>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          © 2026 GroceryMart — Fresh groceries at
          your doorstep.
        </p>
      </footer>
    </div>
  );
}