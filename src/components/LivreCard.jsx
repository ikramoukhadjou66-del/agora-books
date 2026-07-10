 import { useApp } from "../context";

export default function LivreCard({ book }) {
  const { addToCart } = useApp();

  const imageSrc =
    book.image_url ||
    book.image ||
    book.cover ||
    book.authors?.photo_url ||
    "/placeholder.jpg";

  const title = book.title || "بدون عنوان";
  const author = book.author || book.authors?.name || "غير معروف";
  const category = book.category || "بدون تصنيف";
  const description =
    book.description ||
    book.bio ||
    book.authors?.bio ||
    "لا يوجد وصف حاليا.";
  const price = Number(book.price || 0);

  return (
    <div className="book-card">
      <div className="book-image">
        <img
          src={imageSrc}
          alt={title}
          onError={(event) => {
            event.currentTarget.src = "/placeholder.jpg";
          }}
        />
      </div>

      <div className="book-info">
        <h3 className="book-title">{title}</h3>

        <p className="book-author">{author}</p>

        <span className="category">{category}</span>

        <p className="book-description">{description.slice(0, 90)}...</p>

        <p className="price">{price} MAD</p>

        <div className="book-buttons">
          <button className="btn-primary" onClick={() => addToCart(book)}>
            🛒 إضافة للسلة
          </button>

          <button className="btn-outline">تفاصيل</button>
        </div>
      </div>
    </div>
  );
}