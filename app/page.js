// app/page.jsx
"use client";

// Entry point utama. Saat live coding: mulai dari sini, jelaskan
// "Saya pakai App Router Next.js, 'use client' karena ada interaksi user"
// Komponen ini sengaja dibuat TIPIS — semua logic ada di custom hook

import { useState } from "react";
import { usePosts } from "@/app/hooks/usePosts";
import SearchBar from "@/app/components/SearchBar";
import PostList from "@/app/components/PostList";
import Pagination from "@/app/components/Pagination";

export default function HomePage() {
  // Toggle antara pagination dan infinite scroll
  // Saat live coding: ini poin bagus untuk tunjukkan flexibility
  const [mode, setMode] = useState("pagination"); // "pagination" | "infinite"

  const {
    posts,
    allFiltered,
    query,
    loading,
    error,
    page,
    totalPages,
    handleSearch,
    goToPage,
    POSTS_PER_PAGE,
  } = usePosts();

  // --- Loading State ---
  if (loading) {
    return (
      <main className="container">
        <div
          className="skeleton-wrapper"
          aria-label="Loading posts"
          role="status"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-line short" />
              <div className="skeleton-line" />
              <div className="skeleton-line medium" />
            </div>
          ))}
        </div>
      </main>
    );
  }

  // --- Error State ---
  if (error) {
    return (
      <main className="container">
        <div className="error-state" role="alert">
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="retry-btn"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="container">
      {/* Header */}
      <header className="page-header">
        <h1 className="page-title">Post Explorer</h1>
        <p className="page-subtitle">{allFiltered.length} posts available</p>
      </header>

      {/* Toggle Mode — tunjukkan bisa handle dua pattern sekaligus */}
      <div className="mode-toggle" role="group" aria-label="Display mode">
        <button
          onClick={() => setMode("pagination")}
          className={`mode-btn ${mode === "pagination" ? "active" : ""}`}
        >
          Pagination
        </button>
        <button
          onClick={() => setMode("infinite")}
          className={`mode-btn ${mode === "infinite" ? "active" : ""}`}
        >
          Infinite Scroll
        </button>
      </div>

      {/* Search */}
      <SearchBar
        query={query}
        onSearch={handleSearch}
        totalResults={allFiltered.length}
      />

      {/* Posts */}
      <PostList
        posts={posts}
        allFiltered={allFiltered}
        query={query}
        mode={mode}
      />

      {/* Pagination — hanya tampil di mode pagination */}
      {mode === "pagination" && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
      )}

      {/* Info footer */}
      {mode === "pagination" && allFiltered.length > 0 && (
        <p className="page-info" aria-live="polite">
          Page {page} of {totalPages} · showing{" "}
          {Math.min(
            POSTS_PER_PAGE,
            allFiltered.length - (page - 1) * POSTS_PER_PAGE,
          )}{" "}
          posts
        </p>
      )}
    </main>
  );
}
