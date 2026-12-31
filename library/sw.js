// 고전의 취향 도서관을 앱으로 설치할 수 있게 돕는 가벼운 서비스 워커입니다.
// 아무것도 저장(캐시)하지 않으므로 새로 배포하면 언제나 최신 화면이 열립니다.

const OFFLINE_PAGE = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>고전의 취향 도서관</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-content: center; gap: 20px; padding: 24px; box-sizing: border-box; text-align: center; word-break: keep-all; background: #120f0c; color: #f6efe2; font-family: system-ui, sans-serif; line-height: 1.7; }
      h1 { margin: 0; font-size: 20px; color: #e2be73; }
      p { margin: 0; }
      a { justify-self: center; padding: 10px 22px; border-radius: 999px; background: #e2be73; color: #16120d; font-weight: 700; text-decoration: none; }
    </style>
  </head>
  <body>
    <h1>고전의 취향 도서관</h1>
    <p>인터넷이 연결되면 다시 문을 열어 드릴게요.</p>
    <a href="">다시 열기</a>
  </body>
</html>`;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // 화면(HTML)을 여는 요청만 다룹니다. 통계·동시 접속·음원·그림 등 나머지는 손대지 않고 그대로 지나갑니다.
  if (request.method !== "GET" || request.mode !== "navigate") return;
  if (url.origin !== self.location.origin || url.pathname.startsWith("/.netlify/")) return;

  event.respondWith(
    fetch(request).catch(
      () => new Response(OFFLINE_PAGE, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }),
    ),
  );
});
