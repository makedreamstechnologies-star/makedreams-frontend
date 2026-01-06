import React, { useRef, useEffect, useState } from "react";
import FadeInUp from "../animations/FadeInUp";
import { getFunFacts } from "../../api/databaseApi/funFactsApi";
import Loader2 from "../Loader/Loader2";

function Counter({ target, duration = 2000 }) {
  const counterRef = useRef(null);

  const formatNumber = (num) => {
    let str = num.toString();
    if (Number(str) > 999) {
      while (/(\d+)(\d{3})/.test(str)) {
        str = str.replace(/(\d+)(\d{3})/, "<span>$1</span>$2");
      }
    }
    return str;
  };

  useEffect(() => {
    const el = counterRef.current;
    let start = 0;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const value = Math.ceil(progress * target);
      // el.textContent = value.toLocaleString();
      el.innerHTML = formatNumber(value);
      if (progress < 1) requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
  }, [target, duration]);

  return (
    <h1 ref={counterRef} className="mycounter">
      0
    </h1>
  );
}

export default function FunFact() {

  const [ffLoading, setffLoading] = useState(true);
  const [funFacts, setFunFact] = useState([]);

  // Getting the Fun Facts Details
  const fetchFF = async()=>{
    try {
        const res = await getFunFacts();
        setFunFact(res.data);
    } catch (error) {
        console.error("Error while fetching Event's Categories details: ", error);
    } finally {
        setffLoading(false);
    }
  };

  useEffect(()=>{
    fetchFF();
  }, []);

  return (
    <>
      { ffLoading ? <Loader2/>
       :
        funFacts.length !== 0 &&
          <section className="funFactArea commonSection">
            <div className="allFacts">
              {funFacts && funFacts.map((curFF, index)=>{
                return (
                  <React.Fragment key={index}>
                    <FadeInUp delay={0.3 + (index % 4) * 0.05}>
                      <div className="singleFacts text-center">
                        <Counter target={curFF.count} duration={3000} />
                        <p className="d-flex flex-column">{curFF.label}</p>
                      </div>
                    </FadeInUp>
                  </React.Fragment>
                )
              })}
              {/* <FadeInUp>
                <div className="singleFacts text-center">
                  <Counter target={42854} duration={3000} />
                  <p className="d-flex flex-column">happy clients</p>
                </div>
              </FadeInUp>
              <FadeInUp delay={0.35}>
                <div className="singleFacts text-center">
                  <Counter target={3583} duration={3000} />
                  <p>project made</p>
                </div>
              </FadeInUp>
              <FadeInUp delay={0.4}>
                <div className="singleFacts text-center">
                  <Counter target={34937} duration={3000} />
                  <p>comments</p>
                </div>
              </FadeInUp> */}
              {/* <FadeInUp delay={0.45}>
                <div className="singleFacts text-center">
                  <Counter target={21527} duration={3000} />
                  <p>letters sent</p>
                </div>
              </FadeInUp> */}
            </div>
          </section>
      }
    </>
  );
}