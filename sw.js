// Service worker do Ponto Digital.
// Guarda a página, o manifesto e os ícones para o aplicativo abrir offline
// depois da primeira visita. O pedido em si continua indo pelo WhatsApp,
// que precisa de internet.
const CACHE = 'ponto-digital-v2';
const ARQUIVOS = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './icon.svg'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE)
            .then(cache => cache.addAll(ARQUIVOS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(chaves => Promise.all(
                chaves.filter(chave => chave !== CACHE).map(chave => caches.delete(chave))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    if (event.request.method !== 'GET') return;

    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        caches.match(event.request).then(resposta => {
            if (resposta) return resposta;
            return fetch(event.request).catch(() => {
                if (event.request.mode === 'navigate') {
                    return caches.match('./index.html');
                }
                return Response.error();
            });
        })
    );
});
