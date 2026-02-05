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
    // const [imgError, setImgError] = useState(false);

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

    // useEffect(() => {
    //     const initFolio = async () => {
    //         // try {
    //             if (portLoading === false && portfolio.length > 0) {
    //                 if ($(".caroselArea").length > 0){
    //                     $('.imageCaros').slick({
    //                         centerMode: true,
    //                         centerPadding: '80px',
    //                         slidesToShow: 3,
    //                         autoplay: true,
    //                         autoplaySpeed: 5000,
    //                         responsive: [
    //                             {
    //                                 breakpoint: 1024,
    //                                 settings: {
    //                                     slidesToShow: 3,
    //                                     slidesToScroll: 3,
    //                                     infinite: true
    //                                 }
    //                             },
    //                             {
    //                                 breakpoint: 600,
    //                                 settings: {
    //                                     slidesToShow: 2,
    //                                     slidesToScroll: 2
    //                                 }
    //                             },
    //                             {
    //                                 breakpoint: 480,
    //                                 settings: {
    //                                     slidesToShow: 1,
    //                                     slidesToScroll: 1
    //                                 }
    //                             }
    //                         ]
    //                     });
    //                 }
    //             }
    //         // } catch (err) {
    //         //     console.error("Error loading carousel script:", err);
    //         // }
    //     };
    //     initFolio();
    // }, [portfolio]);

  return (
    <>
        <StableHeight>
        {portLoading ?
            <Loader2 background="transparent" after={false}/>
          :
            // <div className="caroselArea fadeInUp">
            //     <div className="imageCaros center">
            //         {portfolio && portfolio.map((curPort, index)=>{
            //             return (
            //                 <div className="singleCaros h-25" key={index}>
            //                     {curPort.multipleImages.length === 0 ? <img src="/images/home/caro1.jpg" alt=""/> : <img src={`${import.meta.env.VITE_API_KEY}/api/portfolio/image/${curPort._id}/${0}`} alt={curPort.singleImage?.filename || 'Project image'}/>}
            //                     <div className="centeredCaroText">{curPort.description}</div>
            //                 </div>
            //             )
            //         })}
            //         <div className="singleCaros">
            //             <img src="/images/home/caro1.jpg" alt=""/>
            //         </div>
            //         <div className="singleCaros">
            //             <img src="/images/home/caro2.jpg" alt=""/>
            //         </div>
            //         <div className="singleCaros">
            //             <img src="/images/home/caro3.jpg" alt=""/>
            //         </div>
            //         <div className="singleCaros">
            //             <img src="/images/home/caro4.jpg" alt=""/>
            //         </div>
            //         <div className="singleCaros">
            //             <img src="/images/home/caro5.jpg" alt=""/>
            //         </div>
            //     </div>
            //     <div className="clearfix"></div>
            // </div>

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
                                                        <img src={curPort.singleImage.url} width="554" height="554" alt={curPort.singleImage?.filename || "Project image"} loading="lazy"/>
                                                    </div>
                                                )}
                                                <div className="memberDetails carouselDetails">
                                                    {/* <div className={`${curPort.singleImage ? "memberDetails" : "memberDetails memberDetailsNoImg"} carouselDetails`}> */}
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
                                {/* <div id="teamCarousel" className="carousel slide" data-ride="carousel">
                                    <ol className="carousel-indicators">
                                        {portfolio && portfolio.map((curPort, index)=>{
                                            return (
                                                <li data-target="#teamCarousel" data-slide-to={index} className={index === 0 ? "active" : ""} key={index}></li>
                                            )
                                        })}
                                    </ol>
                                    <div className="carousel-inner" role="listbox">
                                        {portfolio && portfolio.map((curPort, index)=>{
                                            return (
                                                <div className={`item ${index === 0 ? "active" : ""}`} key={index}>
                                                    {curPort.singleImage &&
                                                        <div className="memberImg">
                                                            <img src={`${import.meta.env.VITE_API_KEY}/api/portfolio/image/${curPort._id}`} alt={curPort.singleImage?.filename || 'Project image'}/>
                                                        </div>
                                                    }
                                                    <div className="memberDetails carouselDetails">
                                                        <h3>{curPort.title}</h3>
                                                        <p>
                                                            Ullo inventore veritatis et quasi architecto beatae vitae dicta 
                                                            sunt explicabo. Nemo enim ipsam quia voluptas sit 
                                                            aspernatur aut odit aut fugit, sed quia consequuntur magni 
                                                            dolores eos qui ratione voluptatem sequi. Neque 
                                                            porro quisquam est, qui dolorem ipsum quia dolor sit amet, 
                                                            consectetur. Adipisci velit, sed quia non numquam eius modi 
                                                            tempora incidunt ut labore et dolore magnam aliquam quaerat 
                                                            voluptatem. Ut enim ad minima veniam, quis exercitationem
                                                            ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi
                                                            consequatur. Quis autem vel eum iure reprehenderit qui in ea 
                                                            voluptate.
                                                        </p>
                                                        <ul className="memberMeta">
                                                            <li><i className="icon-tags"></i><span>Service{curPort.service.length > 1 ? "s" : ""} Used:</span>
                                                            {curPort.service.map((curService, index) => (
                                                                <React.Fragment key={curService.key}>
                                                                    {index > 0 && <>, </>}
                                                                    {curService.label}
                                                                </React.Fragment>
                                                            ))}</li>
                                                        </ul>
                                                        <div className="mt-4 apply">
                                                            <a href={curPort.url} target="_blank"><button>View Live</button></a>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div> */}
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