import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    // setTimeout(()=>{
      // window.scrollTo(0, 0);
    // }, 100)
    // window.history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    // window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}