// components/PostCard.jsx
"use client";

// Komponen presentasional murni — hanya terima props, tidak ada state/logic
// Saat live coding: "Pure component seperti ini mudah di-test dan di-reuse"

export default function PostCard({ post, searchQuery }) {
  // Highlight teks yang match dengan query search
  // Ini bonus poin di live coding — menunjukkan attention to detail
  const highlight = (text, query) => {
    if (!query.trim()) return text;

    const regex = new RegExp(
      `(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`,
      "gi",
    );
    const parts = text.split(regex);

    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="highlight">
          {part}
        </mark>
      ) : (
        part
      ),
    );
  };

  return (
    <article className="post-card">
      <div className="post-meta">
        <span className="post-id">#{post.id}</span>
        <span className="user-badge">User {post.userId}</span>
      </div>

      <h2 className="post-title">{highlight(post.title, searchQuery)}</h2>

      <p className="post-body">{highlight(post.body, searchQuery)}</p>
    </article>
  );
}
