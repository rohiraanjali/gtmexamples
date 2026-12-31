import { defineConfig } from 'vite';

const pageRoutes = (server) => {
  server.middlewares.use((req, _res, next) => {
    const pathname = req.url?.split('?')[0];
    if (pathname === '/teardown' || /^\/teardown\/[a-z0-9-]+$/i.test(pathname || '')) req.url = req.url.replace(pathname, '/index.html');
    if (pathname === '/partnerwithus' || pathname === '/services') req.url = req.url.replace(pathname, '/services.html');
    next();
  });
};

export default defineConfig({
  plugins: [{
    name: 'page-route-aliases',
    configureServer: pageRoutes,
    configurePreviewServer: pageRoutes,
  }],
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        'chargeflow-teardown': 'chargeflow-teardown.html',
        services: 'services.html'
      },
    },
  },
});
