import React, { useEffect, useRef, useState } from 'react'
import { getProject } from '../../../api/databaseApi/portfolioApi';
import Loader2 from '../../Loader/Loader2';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import FadeInUp from '../../animations/FadeInUp';

function StableHeight({ children }) {
    const ref = useRef(null);
    const [height, setHeight] = useState(null);

    useEffect(() => {
        if (ref.current && !height) {
        setHeight(ref.current.offsetHeight);
        }
    }, [height]);

    return (
        <div style={{ minHeight: height }} ref={ref}>
        {children}
        </div>
    );
}

export default function Carousel() {

    const [portfolio, setPortfolio] = useState([]);
    const [portLoading, setPortLoading] = useState(true);

    const fetchPortfolio = async()=>{
        try {
            const res = await getProject();
            const firstTen = res.data.slice(0, 10);
            setPortfolio(firstTen);
        } catch (error) {
            console.error(error);
        } finally {
            setPortLoading(false);
        }
    }

    useEffect(()=>{
        fetchPortfolio();
    }, []);

  return (
    <>
        <StableHeight>
        {portLoading ?
            <Loader2 background="transparent" after={false}/>
          :
            // <section className="memberArea commonSection">
            portfolio.length !== 0 &&
            <div className="caroselArea">
                <div className="container">
                    <div className="row">
                        <FadeInUp>
                            <div className="singleTesti text-center mb-5">
                                {/* <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt=""/> */}
                                <h2>Featured <span>Projects</span></h2>
                            </div>
                        </FadeInUp>
                        <div className="col-lg-12 col-sm-12 col-xs-12">
                            <FadeInUp>
                                <Swiper
                                    modules={[Pagination, Autoplay]}
                                    pagination={{ clickable: true }}
                                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                                    loop={true}
                                    slidesPerView={1}
                                    className="teamSwiper"
                                >
                                    {portfolio && portfolio.map((curPort, index) => (
                                        <SwiperSlide key={index}>
                                            <div className="item">
                                                {curPort.singleImage === null ? (
                                                    <div className="p-3 memberImg">
                                                        <div className="centeredTextImg text-center">{curPort.title}</div>
                                                    </div>
                                                ) : (
                                                    <div className="memberImg">
                                                        {curPort.singleImage?.url ?
                                                            <img src={curPort.singleImage.url} width="554" height="554" alt={curPort.singleImage?.filename || "Project image"}  loading="lazy"/>
                                                            :
                                                            <img src={`${import.meta.env.VITE_API_KEY}/${curPort.singleImage.path}`} width="554" height="554" alt={curPort.singleImage?.filename || "Project image"}  loading="lazy"/>
                                                        }
                                                    </div>
                                                )}
                                                <div className="memberDetails carouselDetails">
                                                    <h3>{curPort.title}</h3>
                                                    <p>{curPort.summary}</p>
                                                    <ul className="memberMeta">
                                                        <li>
                                                            <i className="icon-tags"></i>
                                                            <span>
                                                            Service{curPort.service.length > 1 ? "s" : ""} Used:
                                                            </span>
                                                            {curPort.service.map((curService, index) => (
                                                            <React.Fragment key={curService.key}>
                                                                {index > 0 && <>, </>}
                                                                {curService.label}
                                                            </React.Fragment>
                                                            ))}
                                                        </li>
                                                    </ul>
                                                    <div className="mt-4 apply">
                                                    {curPort.url.length !== 0 &&
                                                        <a href={curPort.url} target="_blank" rel="noreferrer">View Live</a>
                                                    }
                                                    </div>
                                                </div>
                                            </div>
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </FadeInUp>
                        </div>
                    </div>
                </div>
                </div>
            // </section>
        }
        </StableHeight>
    </>
  )
}