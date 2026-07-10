 import { useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase";
import LivreCard from "../components/LivreCard";

const defaultCategories = [
  "كل التصنيفات",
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

export default function Books() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState(defaultCategories);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("كل التصنيفات");
  const [author, setAuthor] = useState("كل المؤلفين");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    setErrorMessage("");

    const { data: booksData, error: booksError } = await supabase
      .from("books")
      .select("*, authors:author_id(*)");

    const { data: categoriesData } = await supabase
      .from("categories")
      .select("*");

    if (booksError) {
      console.log(booksError);
      setErrorMessage("وقع مشكل أثناء تحميل الكتب. تأكد من Supabase.");
      setLoading(false);
      return;
    }

    setBooks(booksData || []);

    if (categoriesData && categoriesData.length > 0) {
      const dbCategories = categoriesData
        .map((item) => item.name || item.title)
        .filter(Boolean);

      setCategories(["كل التصنيفات", ...dbCategories]);
    }

    setLoading(false);
  }

  const authors = useMemo(() => {
    const list = books
      .map((book) => book.author || book.authors?.name)
      .filter(Boolean);

    return ["كل المؤلفين", ...new Set(list)];
  }, [books]);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (search.trim()) {
      const value = search.trim().toLowerCase();

      result = result.filter((book) => {
        const title = String(book.title || "").toLowerCase();
        const authorName = String(
          book.author || book.authors?.name || ""
        ).toLowerCase();
        const description = String(
          book.description || book.bio || book.authors?.bio || ""
        ).toLowerCase();

        return (
          title.includes(value) ||
          authorName.includes(value) ||
          description.includes(value)
        );
      });
    }

    if (category !== "كل التصنيفات") {
      result = result.filter((book) => book.category === category);
    }

    if (author !== "كل المؤلفين") {
      result = result.filter(
        (book) => (book.author || book.authors?.name) === author
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
    }

    if (sort === "price-high") {
      result.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
    }

    if (sort === "title") {
      result.sort((a, b) =>
        String(a.title || "").localeCompare(String(b.title || ""), "ar")
      );
    }

    if (sort === "newest") {
      result.sort((a, b) => {
        const dateA = new Date(a.created_at || 0).getTime();
        const dateB = new Date(b.created_at || 0).getTime();
        return dateB - dateA;
      });
    }

    return result;
  }, [books, search, category, author, sort]);

  return (
    <main className="books-page">
      <section className="books-hero">
        <span className="section-badge">مكتبة أڭورا</span>

        <h1>اكتشف كتب دار أڭورا</h1>

        <p>
          تصفح أحدث الإصدارات الفكرية والأدبية، وابحث حسب العنوان أو الكاتب
          أو التصنيف بطريقة سهلة واحترافية.
        </p>
      </section>

      <section className="books-tools">
        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="ابحث عن كتاب، مؤلف، أو وصف..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select value={author} onChange={(e) => setAuthor(e.target.value)}>
          {authors.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">الأحدث</option>
          <option value="price-low">السعر من الأقل للأعلى</option>
          <option value="price-high">السعر من الأعلى للأقل</option>
          <option value="title">حسب العنوان</option>
        </select>
      </section>

      <div className="books-count">
        تم العثور على <strong>{filteredBooks.length}</strong> كتاب
      </div>

      {loading && (
        <div className="loading-state">
          <div className="loader"></div>
          <p>جاري تحميل الكتب...</p>
        </div>
      )}

      {!loading && errorMessage && (
        <div className="error-state">
          <h3>حدث خطأ</h3>
          <p>{errorMessage}</p>
          <button onClick={fetchData}>إعادة المحاولة</button>
        </div>
      )}

      {!loading && !errorMessage && filteredBooks.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>لا توجد كتب مطابقة</h3>
          <p>جرب تغيير كلمة البحث أو التصنيف أو المؤلف.</p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("كل التصنيفات");
              setAuthor("كل المؤلفين");
              setSort("newest");
            }}
          >
            مسح الفلاتر
          </button>
        </div>
      )}

      {!loading && !errorMessage && filteredBooks.length > 0 && (
        <div className="books-grid">
          {filteredBooks.map((book) => (
            <LivreCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </main>
  );
}