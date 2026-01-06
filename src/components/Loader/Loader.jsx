import { usePageLoader } from "../../hooks/usePageLoader";

export default function Loader() {

  // const location = useLocation();

  // useEffect(() => {
  //   if (window.jQuery) {
  //     const $ = window.jQuery;
  //     const $loader = $(loaderRef.current);

  //     // Immediately show loader
  //     $loader.stop(true, true).css({ display: 'block', opacity: 1 });

  //     // Fade out after slight delay
  //     const timeout = setTimeout(() => {
  //       $loader.delay(500).fadeOut('slow');
  //     }, 100); // Wait a bit to simulate "loading"

  //     return () => clearTimeout(timeout);
  //   }
  // }, [location.pathname]);



  // useEffect(() => {
  //   if (window.jQuery) {
  //     const $ = window.jQuery;

  //     function handleLoader() {
  //       const $loader = $('.loaderWrap');
  //       if ($loader.length > 0) {
  //         $loader.delay(500).fadeOut('slow');
  //       }
  //     }

  //     // Prevents duplicate bindings
  //     $(window).off('load', handleLoader);
  //     $(window).on('load', handleLoader);

  //     // If the page is already loaded (e.g., via React Fast Refresh), trigger manually
  //     if (document.readyState === 'complete') {
  //       handleLoader();
  //     }

  //     // Clean up
  //     return () => {
  //       $(window).off('load', handleLoader);
  //     };
  //   }
  // }, [location.pathname]);

  usePageLoader();

  return (
    <div className="loaderWrap">
        <div id='loader'>
            <div className='diamond'></div>
            <div className='diamond'></div>
            <div className='diamond'></div>
        </div>
    </div>
  )
}