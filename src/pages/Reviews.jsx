 const reviews = [
  {
    name: "سارة من طنجة",
    text: "تعامل راق والكتب وصلاتني بسرعة وبجودة ممتازة.",
  },
  {
    name: "يوسف من الرباط",
    text: "دار نشر محترمة وإصداراتها الفكرية رائعة.",
  },
  {
    name: "هند من الدار البيضاء",
    text: "الموقع منظم وسهل والتواصل عبر واتساب ممتاز.",
  },
];

export default function Reviews() {
  return (
    <main className="reviews-page">
      <span className="section-badge">آراء الزبناء</span>
      <h1>ماذا يقول قراؤنا؟</h1>
      <p className="reviews-subtitle">
        شهادات قراء وزبناء دار أڭورا حول جودة الكتب والتواصل والخدمة.
      </p>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <div className="review-card" key={review.name}>
            <div className="stars">★★★★★</div>
            <p>{review.text}</p>
            <strong>{review.name}</strong>
          </div>
        ))}
      </div>
    </main>
  );
}