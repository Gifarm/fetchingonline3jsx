// components/SearchBar.jsx
"use client";

// Komponen ini hanya urusin tampilan search input
// Logic debounce ada di usePosts hook — separation of concerns

export default function SearchBar({ query, onSearch, totalResults }) {
  return (
    <div className="search-wrapper">
      <div className="search-input-wrap">
        {/* Icon search — inline SVG, tidak butuh library */}
        <svg
          className="search-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="text"
          placeholder="Search posts by title or content..."
          value={query}
          // Langsung pass ke onSearch — debounce dihandle di hook
          onChange={(e) => onSearch(e.target.value)}
          className="search-input"
          aria-label="Search posts"
        />

        {/* Clear button — hanya muncul saat ada query */}
        {query && (
          <button
            onClick={() => onSearch("")}
            className="clear-btn"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Result count — informatif untuk user */}
      {query && (
        <p className="result-count">
          Found <strong>{totalResults}</strong> post
          {totalResults !== 1 ? "s" : ""} for &quot;{query}&quot;
        </p>
      )}
    </div>
  );
}
