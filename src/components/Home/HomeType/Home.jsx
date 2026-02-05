import Feature from '../Feature/Feature';
import Slider from '../Slider';
import Carousel from '../Feature/Carousel';
import Testimonial from '../Feature/Testimonial';
import Skill from '../Skill/Skill';
import FunFact from '../FunFact';
// import Subscribe from '../../Subscribe';

export default function Home() {
  return (
    <>
      <Slider/>
      <section className="featureArea commonSection firstHome">
        <Feature/>
        <Carousel/>
        <Testimonial/>
      </section>
      <Skill/>
      <FunFact/>
      {/* <Subscribe/> */}
      {/* <BlogSection/> */}
    </>
  )
}