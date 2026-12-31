import { defineConfig } from 'vite';

export default defineConfig({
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
