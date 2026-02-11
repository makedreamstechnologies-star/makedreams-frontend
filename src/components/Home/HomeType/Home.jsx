import Feature from '../Feature/Feature';
import Slider from '../Slider';
import Carousel from '../Feature/Carousel';
import Testimonial from '../Feature/Testimonial';
import Skill from '../Skill/Skill';
import FunFact from '../FunFact';
import { useEffect, useRef, useState } from 'react';
import { getProject } from '../../../api/databaseApi/portfolioApi';
import { getReview } from '../../../api/databaseApi/reviewApi';
import Loader2 from '../../Loader/Loader2';

export default function Home() {

  // For scrolling to Feature component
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

  // For fetching portfolio and reviews
  const [portfolio, setPortfolio] = useState([]);
  const [review, setReview] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async()=>{
      try {
        const [portfolioRes, reviewRes] = await Promise.all([
          getProject(),
          getReview(),
        ]);
        setPortfolio(portfolioRes.data.slice(0, 10));
        setReview(reviewRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
  }

  useEffect(()=>{
      fetchData();
  }, []);

  return (
    <>
      <Slider handleOnServicesClick={handleOnServicesClick}/>
      <section className="featureArea commonSection firstHome">
        <div ref={servicesRef}>
          <Feature/>
        </div>
        {loading ?
          <Loader2 background="transparent" after={false}/>
          :
          <>
            <Carousel portfolio={portfolio}/>
            <Testimonial review={review}/>
          </>
        }
      </section>
      <Skill/>
      <FunFact/>
    </>
  )
}