import { useEffect } from 'react'
import ScrollToTop from '../ScrollToTop'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Subscribe from '../Subscribe'
import Footer from './Footer'
import Loader from '../Loader/Loader'
import BactToTop from '../BactToTop'
import { updatedTitle } from '../TitleFunction'
import FadeInUp from '../animations/FadeInUp'
// import { usePageLoader } from '../../hooks/usePageLoader'

export default function AppLayout() {

  // usePageLoader();

  updatedTitle();

  // useEffect(() => {
  //   const loader = document.getElementById("initial-loader");
  //   if (loader) {
  //     loader.style.display = "none";
  //   }
  // }, []);

  // useEffect(() => {
  //   // const tawkScript = document.createElement("script");
  //   // tawkScript.async = true;
  //   // // tawkScript.src = "https://embed.tawk.to/685a60615dc248190eeacdcb/1iugggvkt"; 
  //   // tawkScript.src = `${import.meta.env.VITE_TAWK_CHAT_BOT}`;
  //   // tawkScript.charset = "UTF-8";
  //   // tawkScript.setAttribute("crossorigin", "*");
  //   // document.body.appendChild(tawkScript);

  //   // return () => {
  //   //   tawkScript.remove();
  //   // };

  //   var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
  //   (function(){
  //     var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
  //     s1.async=true;
  //     s1.src='https://embed.tawk.to/685a60615dc248190eeacdcb/1iugggvkt';
  //     s1.charset='UTF-8';
  //     s1.setAttribute('crossorigin','*');
  //     s0.parentNode.insertBefore(s1,s0);
  //   })();

  //   // When the script loads, minimize it
  //   window.Tawk_API = window.Tawk_API || {};
  //   window.Tawk_API.onLoad = function () {
  //     window.Tawk_API.minimize();
  //   };
  // }, []);

  useEffect(() => {
    // var Tawk_API = Tawk_API || {};
    // var Tawk_LoadStart = new Date();

    // (function () {
    //   var s1 = document.createElement("script"),s0=document.getElementsByTagName("script")[0];
    //   s1.async = true;
    //   s1.src = `${import.meta.env.VITE_TAWK_CHAT_BOT}`;
    //   s1.charset = "UTF-8";
    //   s1.setAttribute("crossorigin", "*");
    //   s0.parentNode.insertBefore(s1,s0);
    // })();

    var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
    (function(){
      var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
      s1.async=true;
      s1.src=`${import.meta.env.VITE_TAWK_CHAT_BOT}`;
      s1.charset='UTF-8';
      s1.setAttribute('crossorigin','*');
      s0.parentNode.insertBefore(s1,s0);
    })();

    // Force popup view after script loads
    // window.Tawk_API = window.Tawk_API || {};
    // window.Tawk_API.onLoad = function () {
    //   window.Tawk_API.maximize();
    // };
  }, []);

  return (
    <>
      <Loader/>
      <div className="boxWrapper">
        <ScrollToTop/>
        <Header/>
        <Outlet/>
        <section className="subscribeArea">
          <div className="container">
            <FadeInUp>
            <div className="row">
              <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                <Subscribe/>
              </div>
            </div>
            </FadeInUp>
          </div>
        </section>
        <Footer/>
        <BactToTop/>
      </div>
    </>
  )
}