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
                                                    {curReview.profileImage?.url ?
                                                        <img src={curReview.profileImage.url} alt={curReview.profileImage?.filename || "Client Image"}/>
                                                        :
                                                        <img src={`${import.meta.env.VITE_API_KEY}/${curReview.profileImage.path}`} alt={curReview.profileImage?.filename || "Client Image"}/>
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
            </FadeInUp>
        }
    </>
  )
}