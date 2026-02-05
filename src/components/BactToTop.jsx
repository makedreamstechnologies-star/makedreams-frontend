
export default function BactToTop() {

  const scrollToSection = ()=>{
      // window.scrollTo({
      // top: ref.current.offsetTop,
      // behavior: 'smooth'
      // })
      window.scrollTo({
      top: 0,
      behavior: 'smooth'
      });
  };

  return (
    <div id="backto" onClick={scrollToSection}><img src="/images/backto.png" width="15" height="8" alt="Top"/></div>
    // <div id="backto" onClick={scrollToSection}><img src="/images/backto.png" width="10" height="5" alt="Top"/></div>
  )
}