import { useEffect, useState } from 'react';
import FadeInUp from '../../animations/FadeInUp';

export default function Feature() {
  const services = [
    { title: "Laravel", desc: "Secure and scalable web applications built with modern Laravel architecture.", img: "/images/logo/Laravel.webp" },
    { title: "AI Solutions", desc: "AI solutions including chatbots, data analytics, and intelligent automation.", img: "/images/logo/ai.webp" },
    { title: "Angular.js", desc: "Fast, interactive, and dynamic front-end apps powered by Angular.js.", img: "/images/logo/Angular.webp" },
    { title: "Flutter", desc: "Beautiful, high-speed mobile apps for Android and iOS with Flutter.", img: "/images/logo/Flutter.webp" },
    { title: "PHP", desc: "PHP solutions tailored to match your exact business needs.", img: "/images/logo/php.webp" },
    { title: "Magento", desc: "Powerful and feature-rich Magento development for growth-focused eCommerce.", img: "/images/logo/Magneto.webp" },
    { title: "API Integration", desc: "Reliable API integrations that connect systems and automate workflows.", img: "/images/logo/api.webp" },
    { title: "CodeIgniter", desc: "Lightweight and high-performance web applications using CodeIgniter.", img: "/images/logo/CodeIgniter.webp" },
    // { title: "X-Cart", desc: "Flexible and secure X-Cart development for modern online stores.", img: "/images/logo/X-Cart.webp" },
  ];

  // const isNotWide = window.innerWidth <= 1199;
  const [load, setLoad] = useState(false);
  const [isNotWide, setIsNotWide] = useState(window.innerWidth <= 1199);

  useEffect(()=>{
    const onResize = ()=> setIsNotWide(window.innerWidth <= 1199)
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleLoadMore = ()=>{
    setLoad(prev => !prev);
  };

  const visibleServices = isNotWide && !load ? services.slice(0, 4) : services;

  return (
    <div className="container">
      <div className="row">
        <FadeInUp>
          <div className="singleTesti text-center mb-5">
            <h2 className="commonTittle">Our <span>Services</span></h2>
            <p className="subTittle">Delivering modern, efficient, and scalable digital solutions that help businesses grow and succeed.</p>
          </div>
        </FadeInUp>
        {visibleServices.map((service, index) => {
          return (
            <div key={index} className="col-lg-3 col-sm-6 col-xs-12 text-center mb-5">
              <FadeInUp delay={0.3 + (index % 4) * 0.05}>
                <div className="featureImg">
                  <img src={service.img} width="180" height="115" alt={service.title} loading="lazy"/>
                </div>
                <div className="featureContent">
                  <h3>
                    <a>
                      {service.title.includes(' ') ?
                        <>
                          {service.title.split(' ')[0]} <span>{service.title.split(' ')[1]}</span>
                        </>
                       :
                        <>
                          {service.title} <span></span>
                        </>
                      }
                    </a>
                  </h3>
                  <p>{service.desc}</p>
                </div>
              </FadeInUp>
            </div>
          )
        })}
        {isNotWide &&
          <div className="col-lg-12 text-center">
            <a className="defaultButton" onClick={handleLoadMore}>{load ? "Load Less" : "Load More"}</a>
          </div>
        }
      </div>
    </div>
  );
}