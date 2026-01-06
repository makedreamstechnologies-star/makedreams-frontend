import { useEffect, useState } from 'react'
import { getReview } from '../../../api/databaseApi/reviewApi';
import Loader2 from '../../Loader/Loader2';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";
import FadeInUp from '../../animations/FadeInUp';

export default function Testimonial() {

    const [reviewLoading, setReviewLoading] = useState(true);
    const [review, setReview] = useState([]);

    const fetchReview = async()=>{
        try {
            const res = await getReview();
            setReview(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setReviewLoading(false);
        }
    }

    useEffect(()=>{
        fetchReview();
    }, []);

  return (
    <>
        { reviewLoading ?
            <Loader2 background="transparent" after={false}/>
          :
            review.length !== 0 &&
            <FadeInUp>
                <div className="testimonialFirstHome">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-10 col-lg-offset-1 col-sm-offset-1 col-sm-10 col-xs-12 text-center">
                                <div className="singleTesti">
                                    <h2>What Our <img className="testiImg" src="/images/MAKEDREAMSlogo.webp" alt="Makedreams Logo" width="80" height="58" loading="lazy"/> <span>Happy Clients Say</span></h2>
                                </div>
                                <div className="col-lg-12 col-sm-12 col-xs-12">
                                <Swiper
                                    modules={[Pagination, Autoplay]}
                                    pagination={{ clickable: true }}
                                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                                    loop={true}
                                    slidesPerView={1}
                                    autoHeight={true}
                                    className="testimonialSwiper carousel-inner"
                                >
                                    {review && review.map((curReview, index) => {
                                        const name = curReview.reviewBy.split(" ");
                                        return (
                                            <SwiperSlide key={index} className="item">
                                                <div className="quote ps-3 pe-3 mb-5">
                                                    <p className="quotation">{curReview.reviewText}</p>
                                                    <div className="clientTestiImg">
                                                    {/* {curReview.profileImage === undefined ? (
                                                        <img src="/images/home/testi.jpg" alt="" />
                                                    ) : (
                                                        <img
                                                        src={curReview.profileImage.url}
                                                        alt={
                                                            curReview.profileImageData?.filename ||
                                                            "Client Image"
                                                        }
                                                        loading="lazy"
                                                        />
                                                    )} */}
                                                    {curReview.profileImage &&
                                                        <img
                                                            src={curReview.profileImage.url}
                                                            alt={
                                                                curReview.profileImageData?.filename ||
                                                                "Client Image"
                                                            }
                                                            loading="lazy"
                                                        />
                                                    }
                                                    </div>
                                                    <p className="name">
                                                    - <span>{name[0]}</span> {name[1]} -
                                                    </p>
                                                </div>
                                            </SwiperSlide>
                                        );
                                    })}
                                </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div id="blogCarousel" className="carousel slide" data-ride="carousel">
                    <ol className="carousel-indicators">
                        {review && review.length !== 1 && review.map((curReview, index)=>{
                            return (
                                <li key={index} data-target="#blogCarousel" data-slide-to={`${index}`} className={`${index === 0 && "active"}`}></li>
                            )
                        })}
                    </ol>
                    <div className="testimonialFirstHome">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-10 col-lg-offset-1 col-sm-offset-1 col-sm-10 col-xs-12 text-center">
                                    <div className="singleTesti">
                                        <h2>What Our <img className="testiImg" src="images/MAKEDREAMSlogo.webp" alt=""/> <span>Happy Clients Say</span></h2>
                                    </div>
                                    <div className="carousel-inner" role="listbox">
                                        { review && review.map((curReview, index)=>{
                                                const name = curReview.reviewBy.split(" ");
                                                return (
                                                    <div className={`item ${index === 0 && "active" }`} key={index}>
                                                        <div className="quote ps-3 pe-3">
                                                            <p className="quotation">{curReview.reviewText}</p>
                                                            <div className="clientTestiImg">
                                                                {curReview.profileImage === undefined ? <img src="/images/home/testi.jpg" alt=""/> : <img src={`${import.meta.env.VITE_API_KEY}/api/review/image/${curReview._id}`} alt={curReview.profileImageData?.filename || 'Blog image'}/>}
                                                            </div>
                                                            <p className="name mb-2">-  <span>{name[0]}</span> {name[1]}  -</p>
                                                        </div>
                                                    </div>
                                                )
                                            })
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}
            </FadeInUp>
        }
    </>
  )
}