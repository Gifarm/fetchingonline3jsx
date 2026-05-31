// components/PostList.jsx
"use client";

// Komponen ini handle dua mode: Pagination (default) dan Infinite Scroll
// Saat live coding: tunjukkan IntersectionObserver — interviewer terkesan
// karena ini native browser API, bukan pakai library scroll

import { useEffect, useRef, useState, useCallback } from "react";
import PostCard from "./PostCard";

const INFINITE_STEP = 10; // berapa post ditambah tiap scroll ke bawah

export default function PostList({
  posts,
  allFiltered,
  query,
  mode = "pagination",
}) {
  // State khusus infinite scroll
  const [visibleCount, setVisibleCount] = useState(INFINITE_STEP);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  // Ref untuk sentinel element — elemen tak terlihat di bawah list
  const sentinelRef = useRef(null);

  // Reset saat data berubah (misal: search baru)
  useEffect(() => {
    setVisibleCount(INFINITE_STEP);
  }, [allFiltered]);

  ("Ini bukan runtime error dan tidak menyebabkan bug pada aplikasi. Ini berasal dari rule ESLint react-hooks/set-state-in-effect yang memberi peringatan ketika setState dipanggil langsung di dalam useEffect.");

  ("Pada kasus ini saya sengaja me-reset visibleCount ketika allFiltered berubah agar infinite scroll kembali ke kondisi awal saat user melakukan pencarian baru. Secara fungsional ini memang kebutuhan fitur, bukan efek samping yang tidak disengaja.");

  //   Kemudian kalau interviewer bertanya kenapa tidak dihilangkan:

  ("Bisa dihilangkan dengan pendekatan lain seperti remount component menggunakan key, atau merestrukturisasi state supaya reset terjadi di parent. Tetapi menurut saya untuk kasus ini solusi ini lebih eksplisit dan mudah dipahami karena hubungan sebab-akibatnya jelas: data berubah → jumlah item yang terlihat di-reset.");

  // --- INFINITE SCROLL dengan IntersectionObserver ---
  const loadMore = useCallback(() => {
    if (isFetchingMore) return;
    if (visibleCount >= allFiltered.length) return;

    setIsFetchingMore(true);

    // Simulasikan delay network — di production ini bisa jadi API call
    setTimeout(() => {
      setVisibleCount((prev) =>
        Math.min(prev + INFINITE_STEP, allFiltered.length),
      );
      setIsFetchingMore(false);
    }, 600);
  }, [isFetchingMore, visibleCount, allFiltered.length]);

  useEffect(() => {
    if (mode !== "infinite") return;

    // IntersectionObserver: callback dipanggil saat sentinel masuk viewport
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      {
        threshold: 0.1, // 10% dari sentinel terlihat sudah cukup trigger
      },
    );

    const sentinel = sentinelRef.current;
    if (sentinel) observer.observe(sentinel);

    // Cleanup: disconnect observer saat komponen unmount
    return () => {
      if (sentinel) observer.unobserve(sentinel);
    };
  }, [loadMore, mode]);

  // Post yang ditampilkan: pagination pakai `posts` dari hook,
  // infinite scroll pakai slice dari allFiltered
  const displayedPosts =
    mode === "infinite" ? allFiltered.slice(0, visibleCount) : posts;

  if (displayedPosts.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p>No posts found matching your search.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="post-list" role="list">
        {displayedPosts.map((post) => (
          <PostCard key={post.id} post={post} searchQuery={query} />
        ))}
      </div>

      {/* Sentinel element — tidak terlihat, hanya trigger observer */}
      {mode === "infinite" && (
        <div ref={sentinelRef} className="sentinel" aria-hidden="true">
          {isFetchingMore && (
            <div
              className="loading-more"
              role="status"
              aria-label="Loading more posts"
            >
              <span className="spinner" />
              Loading more...
            </div>
          )}
          {visibleCount >= allFiltered.length && allFiltered.length > 0 && (
            <p className="end-message">
              You&apos;ve seen all {allFiltered.length} posts ✓
            </p>
          )}
        </div>
      )}
    </div>
  );
}
