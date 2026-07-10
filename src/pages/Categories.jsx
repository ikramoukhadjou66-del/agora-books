const categories = [
  "كتب فلسفية",
  "كتب تاريخية",
  "كتب دينية",
  "كتب علم النفس",
  "ترجمات",
  "روايات",
  "شعر",
  "دراسات",
  "كتب أجنبية",
];

export default function Categories() {
  return (
    <main className="page">
      <span className="section-badge">تصنيفات الكتب</span>
      <h1>اكتشف الكتب حسب التصنيف</h1>

      <div className="categories-grid">
        {categories.map((cat) => (
          <div className="category-card" key={cat}>
            <div className="cat-icon">📘</div>
            <h3>{cat}</h3>
            <p>تصفح مجموعة مختارة من إصدارات دار أڭورا.</p>
          </div>
        ))}
      </div>
    </main>
  );
}