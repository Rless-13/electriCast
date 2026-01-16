import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        about: resolve(__dirname, 'src/pages/about.html'),
        services: resolve(__dirname, 'src/pages/services.html'),
        serviceElectrical: resolve(__dirname, 'src/pages/service-electrical.html'),
        serviceMaintenance: resolve(__dirname, 'src/pages/service-maintenance.html'),
        serviceInstallation: resolve(__dirname, 'src/pages/service-installation.html'),
        contact: resolve(__dirname, 'src/pages/contact.html'),
        privacy: resolve(__dirname, 'src/pages/privacy.html'),
        terms: resolve(__dirname, 'src/pages/terms.html')
      }
    }
  },
  server: {
    open: true
  }
})
