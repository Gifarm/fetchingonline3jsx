// hooks/usePosts.js
// Custom hook ini merangkum semua logic: fetch, search, debounce, pagination
// Saat live coding: "Saya pisahkan logic ke custom hook agar komponen tetap bersih"

import { useState, useEffect, useCallback, useRef } from "react";
import { debounce } from "@/app/utils/debounce";

const API_URL = "https://jsonplaceholder.typicode.com/posts";
const POSTS_PER_PAGE = 10;

export function usePosts() {
  const [allPosts, setAllPosts] = useState([]); // data mentah dari API
  const [filtered, setFiltered] = useState([]); // hasil filter search
  const [query, setQuery] = useState(""); // nilai input search
  const [page, setPage] = useState(1); // halaman saat ini
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- FETCH semua data sekali di awal ---
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await fetch(API_URL);

        // Saat live coding: selalu cek response.ok sebelum .json()
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

        const data = await res.json();
        setAllPosts(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // --- DEBOUNCED SEARCH ---
  // useRef agar referensi debounced fn tidak berubah tiap render
  const debouncedSearch = useRef(
    debounce((value, posts) => {
      const q = value.toLowerCase().trim();
      const result = q
        ? posts.filter(
            (p) =>
              p.title.toLowerCase().includes(q) ||
              p.body.toLowerCase().includes(q),
          )
        : posts;

      setFiltered(result);
      setPage(1); // reset ke halaman pertama saat search berubah
    }, 400),
  ).current;

  // Dipanggil dari SearchBar, trigger debounce
  const handleSearch = useCallback(
    (value) => {
      setQuery(value);
      debouncedSearch(value, allPosts);
    },
    [allPosts, debouncedSearch],
  );

  // --- PAGINATION LOGIC ---
  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);

  // Slice data sesuai halaman aktif
  const currentPosts = filtered.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE,
  );

  const goToPage = useCallback(
    (p) => {
      if (p < 1 || p > totalPages) return;
      setPage(p);
      // Scroll ke atas saat ganti halaman — UX yang baik
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [totalPages],
  );

  return {
    posts: currentPosts, // posts di halaman ini
    allFiltered: filtered, // semua posts hasil filter (untuk total count)
    query,
    loading,
    error,
    page,
    totalPages,
    handleSearch,
    goToPage,
    POSTS_PER_PAGE,
  };
}
