import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-coverflow";
import "swiper/css/autoplay";
import { Autoplay, EffectCoverflow, Navigation } from "swiper/modules";

export default function EventCarousel({ event }) {    
  return (
    <>
        <Swiper
            modules={[Autoplay, EffectCoverflow, Navigation]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={3}
            loop={event.multipleImages.length < 6 ? false : true}
            autoplay={event.multipleImages.length < 6 ? false : { delay: 5000, disableOnInteraction: false }}
            initialSlide={event.multipleImages.length <= 5 && Math.floor(event.multipleImages.length / 2)}
            coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 2,
                slideShadows: false,
            }}
            // allowTouchMove={false}
            // simulateTouch={false}
            navigation={{
                nextEl: ".swipe-button-next",
                prevEl: ".swipe-button-prev",
            }}
            breakpoints={{
                1024: { 
                    slidesPerView: 3,
                    coverflowEffect: { depth: 100, modifier: 2 }
                },
                600: { 
                    slidesPerView: 2,
                    coverflowEffect: { depth: 80, modifier: 2.2 }
                },
                320: { 
                    slidesPerView: 1.5,
                    coverflowEffect: { depth: 10, modifier: 2.5 }
                }
            }}
            className="imageCaros"
        >
            {event &&
                event.multipleImages.map((curImg, index) => (
                    <SwiperSlide key={index} className="singleCaros">
                        {curImg?.url ?
                            <img src={curImg?.url} alt="Event's Image"/>
                            :
                            <img src={`${import.meta.env.VITE_API_KEY}/${curImg.path}`} alt="Event's Image"/>
                        }
                    </SwiperSlide>
                ))}
        </Swiper>
        <div className="swipe-button-prev"></div>
        <div className="swipe-button-next"></div>
    </>
  );
}