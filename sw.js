// Pembersih sisa website lama (Moka Order) di kacamatacheaa.com.
// Menghapus simpanan website lama di HP pengunjung, lalu mencabut dirinya sendiri.
// Simpanan aplikasi lain (panduan, absensi, kasir) tidak disentuh.
const LAMA = ["start-url", "google-fonts-webfonts", "google-fonts-stylesheets", "static-font-assets", "static-image-assets", "next-static-js-assets", "next-image", "static-audio-assets", "static-video-assets", "static-js-assets", "static-style-assets", "next-data", "static-data-assets", "apis", "pages-rsc-prefetch", "pages-rsc", "pages", "cross-origin"];
const milikLama = n => LAMA.includes(n) || (n.startsWith("workbox-") && n.endsWith(self.registration.scope));
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (milikLama(n)) await caches.delete(n);
  await self.clients.claim();
  const buka = await self.clients.matchAll({ type: "window" });
  await self.registration.unregister();
  // Hanya halaman depan yang dimuat ulang, supaya kasir yang sedang dipakai tidak terganggu.
  for (const c of buka) if (new URL(c.url).pathname === "/") c.navigate(c.url).catch(() => {});
})()));
