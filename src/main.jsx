import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AlertProvider } from './context/AlertProvider.jsx'
import { ConfirmProvider } from './context/ConfirmProvider.jsx'

createRoot(document.getElementById('root')).render(
  <AlertProvider>
    <ConfirmProvider>
      <App />
    </ConfirmProvider>
  </AlertProvider>
)

requestAnimationFrame(() => {
  const loader = document.querySelector(".loaderWrap");
  if (loader) {
      loader.style.opacity = "1";
      loader.style.display = "flex";
      setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.transition = "opacity 0.5s ease";
        setTimeout(() => {
          loader.style.display = "none";
        }, 250);
      }, 250);
    }
});

// window.addEventListener("load", () => {
//   const loader = document.querySelector(".loaderWrap");
//   if (loader) {
//       loader.style.opacity = "1";
//       loader.style.display = "flex";
//       setTimeout(() => {
//         loader.style.opacity = "0";
//         loader.style.transition = "opacity 0.5s ease";
//         setTimeout(() => {
//           loader.style.display = "none";
//         }, 100);
//       }, 100);
//     }
// });