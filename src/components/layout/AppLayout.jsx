import { useEffect } from 'react'
import ScrollToTop from '../ScrollToTop'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import BactToTop from '../BactToTop'
import { updatedTitle } from '../TitleFunction'
import Footer from './Footer'

export default function AppLayout() {

  updatedTitle();

  useEffect(() => {
    var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
    (function(){
      var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
      s1.async=true;
      s1.src=`${import.meta.env.VITE_TAWK_CHAT_BOT}`;
      s1.charset='UTF-8';
      s1.setAttribute('crossorigin','*');
      s0.parentNode.insertBefore(s1,s0);
    })();
  }, []);

  return (
    <>
      <div className="boxWrapper">
        <ScrollToTop/>
        <Header/>
        <Outlet/>
        <Footer/>
        <BactToTop/>
      </div>
    </>
  )
}