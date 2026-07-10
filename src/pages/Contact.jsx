export default function Contact() {
  return (
    <main className="page">
      <span className="section-badge">تواصل معنا</span>
      <h1>نحن هنا للإجابة عن أسئلتك</h1>

      <div className="contact-grid">
        <div className="content-card">
          <h3>معلومات التواصل</h3>
          <p>📍 المقر الرئيسي: مدينة طنجة، المغرب</p>
          <p>📞 الهاتف/واتساب: +2120660020214</p>
          <p>📧 البريد الإلكتروني: daragora2020@gmail.com</p>
          <p>🌐 Instagram / Facebook</p>
        </div>

        <div className="content-card">
          <h3>راسلنا</h3>
          <input placeholder="الاسم الكامل" />
          <input placeholder="البريد الإلكتروني" />
          <textarea placeholder="رسالتك"></textarea>
          <button className="btn-primary">إرسال الرسالة</button>
        </div>
      </div>
    </main>
  );
}