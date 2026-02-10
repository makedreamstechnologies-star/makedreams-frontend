import Feature from '../Feature/Feature';
import Slider from '../Slider';
import Carousel from '../Feature/Carousel';
import Testimonial from '../Feature/Testimonial';
import Skill from '../Skill/Skill';
import FunFact from '../FunFact';
import { useRef } from 'react';

export default function Home() {
  const servicesRef = useRef(null);

  const handleOnServicesClick= () => {
    const headerOffset = 80;
    const element = servicesRef.current;

    if (!element) return;

    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }


  return (
    <>
      <Slider handleOnServicesClick={handleOnServicesClick}/>
      <section className="featureArea commonSection firstHome">
        <div ref={servicesRef}>
          <Feature/>
        </div>
        <Carousel/>
        <Testimonial/>
      </section>
      <Skill/>
      <FunFact/>
    </>
  )
}