// components/Pagination.jsx
"use client";

// Saat live coding: jelaskan logika window halaman (tidak tampil semua tombol
// kalau totalPages banyak — hanya range di sekitar halaman aktif)

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  // Generate range halaman yang ditampilkan
  // Contoh: page=5, total=20 → tampilkan [3,4,5,6,7]
  const getPageRange = () => {
    const delta = 2; // berapa halaman di kiri/kanan halaman aktif
    const range = [];

    const start = Math.max(1, page - delta);
    const end = Math.min(totalPages, page + delta);

    for (let i = start; i <= end; i++) {
      range.push(i);
    }
    return range;
  };

  const pageRange = getPageRange();
  const showLeftEllipsis = pageRange[0] > 2;
  const showRightEllipsis = pageRange[pageRange.length - 1] < totalPages - 1;

  return (
    <nav className="pagination" aria-label="Pagination navigation">
      {/* Tombol Previous */}
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="page-btn"
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {/* Halaman pertama selalu tampil */}
      <button
        onClick={() => onPageChange(1)}
        className={`page-btn ${page === 1 ? "active" : ""}`}
        aria-current={page === 1 ? "page" : undefined}
      >
        1
      </button>

      {/* Ellipsis kiri */}
      {showLeftEllipsis && <span className="ellipsis">…</span>}

      {/* Range halaman tengah */}
      {pageRange
        .filter((p) => p !== 1 && p !== totalPages)
        .map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`page-btn ${page === p ? "active" : ""}`}
            aria-current={page === p ? "page" : undefined}
          >
            {p}
          </button>
        ))}

      {/* Ellipsis kanan */}
      {showRightEllipsis && <span className="ellipsis">…</span>}

      {/* Halaman terakhir selalu tampil */}
      {totalPages > 1 && (
        <button
          onClick={() => onPageChange(totalPages)}
          className={`page-btn ${page === totalPages ? "active" : ""}`}
          aria-current={page === totalPages ? "page" : undefined}
        >
          {totalPages}
        </button>
      )}

      {/* Tombol Next */}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="page-btn"
        aria-label="Next page"
      >
        Next →
      </button>
    </nav>
  );
}
