 import Hero from "../components/Hero";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="intro-section">
        <span className="section-badge">دار النشر المغربية</span>
        <h2>دار أڭورا للنشر والتوزيع</h2>
        <p>
          أڭورا فضاء مغربي لنشر المعرفة والفن والإبداع، يهتم بالأعمال الأدبية
          والفكرية والترجمات والدراسات، ويسعى إلى خلق جسر بين القارئ والكتاب
          وبين الثقافة المغربية والعربية والعالمية.
        </p>

        <div className="features-grid">
          <div>📚 إصدارات فكرية وأدبية</div>
          <div>🌍 حضور في معارض الكتاب</div>
          <div>✍️ دعم المؤلفين والمبدعين</div>
          <div>🚚 طلبات وتواصل عبر واتساب</div>
        </div>
      </section>
    </>
  );
}