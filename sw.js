// Service worker HomeNokos: menampilkan notifikasi OTP walau website ditutup.
// Letakkan di folder paling atas website (alamat harus /sw.js).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: "HomeNokos", body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "HomeNokos", {
    body: d.body || "",
    icon: "/icon.png",
    badge: "/icon.png",
    data: { url: d.url || "/" },
    tag: "hn-" + Date.now(),
    renotify: true,
    vibrate: [120, 60, 120],
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "/";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) if ("focus" in c) return c.focus();
    return self.clients.openWindow(url);
  }));
});
