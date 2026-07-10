 import logo from "../assets/logo.jpeg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-shape shape-1"></div>
      <div className="hero-shape shape-2"></div>
      <div className="hero-light"></div>

      <div className="hero-content">
        <div className="logo-orbit">
          <span className="orbit-book orbit-1">📚</span>
          <span className="orbit-book orbit-2">📖</span>
          <span className="orbit-book orbit-3">📘</span>
          <span className="orbit-book orbit-4">📕</span>

          <div className="hero-logo-card">
            <img src={logo} alt="Dar Agora" />
          </div>
        </div>

        <h1>أڭورا</h1>
        <h3>فضاء لنشر المعرفة والفن والإبداع</h3>

        <p>
          فضاء للفكر الحداثي التنويري، للدهشة والاكتشاف، وللقاء المعارف
          وتلاقح الثقافات، والحق في النقد والإبداع، وفي الحوار المفتوح على
          التعدد والتنوع والاختلاف.
        </p>

        <div className="hero-search">
          <input placeholder="ابحث عن كتاب أو مؤلف..." />
          <a href="/books">بحث</a>
        </div>

        <div className="hero-buttons">
          <a href="/books" className="btn-primary">تصفح الكتب</a>
          <a href="/contact" className="btn-outline">تواصل معنا</a>
        </div>
      </div>
    </section>
  );
}