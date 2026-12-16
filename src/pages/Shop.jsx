import { useState } from "react";
import { useCartStore } from "../store/cartStore.js";

const products = [
  { id: 1, name: "UI Starter Kit", description: "Reusable interface components", price: 499, category: "Design system" },
  { id: 2, name: "Dashboard Template", description: "A responsive dashboard layout", price: 799, category: "Template" },
  { id: 3, name: "Icon Pack", description: "A set of interface icons", price: 199, category: "Assets" },
];

const money = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export default function Shop() {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const changeQuantity = useCartStore((state) => state.changeQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalItems = useCartStore((state) => state.totalItems());
  const subtotal = useCartStore((state) => state.subtotal());
  const [order, setOrder] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState({
    fullName: "", email: "", payment: "upi",
  });

  function updateCustomer(event) {
    const { name, value } = event.target;
    setCustomer((current) => ({ ...current, [name]: value }));
  }

  function placeOrder(event) {
    event.preventDefault();
    if (!items.length) return;
    const newOrder = {
      id: `NX-${Date.now().toString().slice(-8)}`,
      items: items.map((item) => ({ ...item })),
      total: subtotal,
      placedAt: new Date().toLocaleString("en-IN"),
      customer: { ...customer },
    };
    setOrder(newOrder);
    clearCart();
    setCheckoutOpen(false);
    setCustomer({ fullName: "", email: "", payment: "upi" });
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">STATE MANAGEMENT</p>
          <h1>Shopping cart</h1>
          <p className="muted">Add products, manage quantities and review your order. Your cart is saved on this device.</p>
        </div>
        <span className="pill">{totalItems} {totalItems === 1 ? "item" : "items"}</span>
      </div>

      {order && (
        <section className="notice success order-confirmation" role="status">
          <strong>Order placed successfully!</strong>
          <p>Demo order {order.id} · {order.placedAt}</p>
          <p>{order.items.reduce((sum, item) => sum + item.quantity, 0)} items · {money(order.total)}</p>
          <p><strong>Customer:</strong> {order.customer.fullName} · {order.customer.email}</p>
          <p><strong>Digital delivery:</strong> Product access would be sent to the email address above.</p>
          <p><strong>Payment method:</strong> {order.customer.payment === "upi" ? "UPI (demo)" : "Card (demo)"}</p>
          <small>This is a frontend demonstration. No payment was collected and no email or real order was sent to a server.</small>
          <button className="text-button" onClick={() => setOrder(null)}>Dismiss</button>
        </section>
      )}

      <section className="shop-grid">
        <div>
          <h2 className="section-title">Products</h2>
          <div className="product-list">
            {products.map((product) => {
              const quantityInCart = items.find((item) => item.id === product.id)?.quantity ?? 0;
              return (
                <article className="product-card" key={product.id}>
                  <div className="product-info">
                    <span className="product-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p className="muted">{product.description}</p>
                    <strong>{money(product.price)}</strong>
                  </div>
                  <button className="button" onClick={() => { addItem(product); setOrder(null); }}>
                    {quantityInCart ? `Add another · ${quantityInCart} in cart` : "Add to cart"}
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="panel cart-panel" aria-label="Shopping cart">
          <div className="panel-heading">
            <h2>Your cart</h2>
            <span className="pill">{totalItems} {totalItems === 1 ? "item" : "items"}</span>
          </div>

          {items.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty-icon" aria-hidden="true">🛒</span>
              <strong>Your cart is empty</strong>
              <p className="muted">Choose a product and add it here. Your selections will stay saved when you refresh.</p>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {items.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-item-main">
                      <strong>{item.name}</strong>
                      <small>{money(item.price)} each</small>
                      <small className="cart-line-total">Line total: {money(item.price * item.quantity)}</small>
                    </div>
                    <div className="quantity" aria-label={`${item.name} quantity`}>
                      <button className="quantity-button" onClick={() => changeQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name}`}>−</button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button className="quantity-button" onClick={() => changeQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name}`}>+</button>
                    </div>
                    <button className="text-button danger-text" onClick={() => removeItem(item.id)}>Remove</button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                <div className="cart-total"><span>Total</span><strong>{money(subtotal)}</strong></div>
              </div>
              <button className="button full-width checkout-button" onClick={() => setCheckoutOpen(true)}>Proceed to checkout · {money(subtotal)}</button>
              <button className="button secondary full-width clear-cart-button" onClick={clearCart}>Clear cart</button>
            </>
          )}
        </aside>
      </section>

      {checkoutOpen && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}>
          <form className="modal-card checkout-modal" onSubmit={placeOrder}>
            <div className="checkout-modal-heading">
              <div>
                <p className="eyebrow">NEXORA CHECKOUT</p>
                <h2>Complete your purchase</h2>
                <p className="muted">Your software and digital components will be associated with your email.</p>
              </div>
              <button type="button" className="text-button" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout">✕</button>
            </div>

            <div className="checkout-fields">
              <label>Full name<input name="fullName" value={customer.fullName} onChange={updateCustomer} placeholder="Your name" autoComplete="name" required minLength={2} /></label>
              <label>Email address<input type="email" name="email" value={customer.email} onChange={updateCustomer} placeholder="you@example.com" autoComplete="email" required /></label>

            </div>

            <fieldset className="payment-options">
              <legend>Payment method</legend>
              <label><input type="radio" name="payment" value="upi" checked={customer.payment === "upi"} onChange={updateCustomer} /> UPI <span>Demo only · no charge</span></label>
              <label><input type="radio" name="payment" value="card" checked={customer.payment === "card"} onChange={updateCustomer} /> Credit / debit card <span>Demo only · no charge</span></label>
            </fieldset>

            <div className="checkout-review">
              <span>{totalItems} {totalItems === 1 ? "digital item" : "digital items"} · Instant digital delivery</span>
              <strong>Order total: {money(subtotal)}</strong>
            </div>
            <p className="checkout-disclaimer">Demo checkout only. No payment is processed and no product access email is sent. A live store would securely process payment and deliver download links or licence keys to your email.</p>
            <div className="modal-actions">
              <button type="button" className="button secondary" onClick={() => setCheckoutOpen(false)}>Back to cart</button>
              <button type="submit" className="button">Complete demo purchase · {money(subtotal)}</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
