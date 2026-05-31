// utils/debounce.js
// Saat live coding, jelasin: "Saya buat utility debounce sendiri
// supaya interviewer tahu saya paham cara kerjanya, bukan cuma pakai library"

export function debounce(fn, delay) {
  let timer;

  return function (...args) {
    // Tiap kali fungsi dipanggil, clear timer sebelumnya
    clearTimeout(timer);

    // Baru set timer baru — eksekusi hanya terjadi setelah user
    // berhenti mengetik selama `delay` ms
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
