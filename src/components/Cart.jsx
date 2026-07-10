 import { Link } from "react-router-dom";
import { useApp } from "../context";

export default function Panier() {
  const {
    cart,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useApp();

  if (cart.length === 0) {
    return (
      <main className="cart-page">
        <section className="cart-empty">
          <div className="cart-empty-icon">📚</div>
          <h1>السلة فارغة</h1>
          <p>لم تقم بإضافة أي كتاب بعد. اكتشف إصدارات أڭورا الآن.</p>
          <Link to="/books" className="btn-primary">
            تصفح الكتب
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <section className="cart-header">
        <span className="section-badge">🛒 سلة المشتريات</span>
        <h1>كتبك المختارة</h1>
        <p>راجع الكتب قبل التواصل معنا لإتمام الطلب.</p>
      </section>

      <section className="cart-layout">
        <div className="cart-list">
          {cart.map((book) => (
            <div className="cart-item" key={book.id}>
              <img src={book.image || "/placeholder.jpg"} alt={book.title} />

              <div className="cart-item-info">
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <span>{book.category}</span>
                <strong>{book.price} MAD</strong>
              </div>

              <div className="quantity-box">
                <button onClick={() => decreaseQuantity(book.id)}>-</button>
                <b>{book.quantity}</b>
                <button onClick={() => increaseQuantity(book.id)}>+</button>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(book.id)}
              >
                حذف
              </button>
            </div>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>ملخص الطلب</h2>

          <div className="summary-row">
            <span>عدد الكتب</span>
            <strong>{cart.reduce((t, item) => t + item.quantity, 0)}</strong>
          </div>

          <div className="summary-row total">
            <span>المجموع</span>
            <strong>{cartTotal} MAD</strong>
          </div>

          <a
            className="btn-primary checkout-btn"
            href={`https://wa.me/212660020214?text=${encodeURIComponent(
              `السلام عليكم، أريد طلب هذه الكتب:\n\n${cart
                .map(
                  (item) =>
                    `- ${item.title} x${item.quantity} = ${
                      Number(item.price || 0) * item.quantity
                    } MAD`
                )
                .join("\n")}\n\nالمجموع: ${cartTotal} MAD`
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            إتمام الطلب عبر واتساب
          </a>

          <button className="clear-cart-btn" onClick={clearCart}>
            إفراغ السلة
          </button>
        </aside>
      </section>
    </main>
  );
}