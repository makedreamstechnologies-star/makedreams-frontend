import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

export function usePageLoader() {

  // const location = useLocation();

  useEffect(() => {
    const loader = document.querySelector(".loaderWrap");
    if (loader) {
      loader.style.opacity = "1";
      loader.style.display = "flex";
      setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.transition = "opacity 0.5s ease";
        setTimeout(() => {
          loader.style.display = "none";
        }, 400);
        // setTimeout(() => loader.remove(), 500);
      }, 400);
    }
  }, []);
  // }, [location.pathname]);
}