// BleuCiel WiZ : service minimal pour permettre l'installation. Aucune donnée n'est mise en cache :
// les chiffres viennent toujours du serveur.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', () => {})
