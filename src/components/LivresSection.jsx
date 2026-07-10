import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import LivreCard from "./LivreCard";

export default function LivresSection() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  async function fetchBooks() {
    const { data, error } = await supabase.from("books").select("*");

    if (!error) setBooks(data);
    setLoading(false);
  }

  if (loading) return <p className="loading">تحميل...</p>;

  if (books.length === 0)
    return <p className="empty">لا توجد كتب حاليا</p>;

  return (
    <div className="books-grid">
      {books.map((book) => (
        <LivreCard key={book.id} book={book} />
      ))}
    </div>
  );
} 