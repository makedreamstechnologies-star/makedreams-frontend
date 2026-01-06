import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('formik')) return 'formik';
            if (id.includes('axios')) return 'axios';
            if (id.includes('framer-motion')) return 'framer-motion';
            if (id.includes('swiper')) return 'swiper';
            if (id.includes('express')) return 'express';
            if (id.includes('dompurify')) return 'dompurify';
            if (id.includes('lodash')) return 'lodash';
            if (id.includes('react-google-recaptcha')) return 'react-google-recaptcha';
            if (id.includes('cloudinary')) return 'cloudinary';
            if (id.includes('react')) return 'react-vendors';
            return 'vendor';
          }
        }
      }
    }
  },
  // server: {
  //   allowedHosts: [
  //     '45fdf68e3e87.ngrok-free.app',
  //     'flourishing-cucurucho-1afbe7.netlify.app'
  //   ],
  //   proxy: {
  //     '/api': 'http://localhost:5174'
  //   }
  // },
})

// export default {
//   build: {
//     rollupOptions: {
//       output: {
//         manualChunks(id) {
//           if (id.includes('node_modules')) {
//             if (id.includes('framer-motion')) return 'framer-motion';
//             if (id.includes('react')) return 'react-vendors';
//             if (id.includes('react-calendar')) return 'react-calendar';
//             if (id.includes('@coreui')) return 'coreui';
//             return 'vendor';
//           }
//         }
//       }
//     }
//   }
// }