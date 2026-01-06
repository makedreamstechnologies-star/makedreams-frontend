import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumb from '../Breadcrumb'
import { getSingleProject } from '../../api/databaseApi/portfolioApi';
import BreadcrumLoader from '../Loader/BreadcrumLoader';
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import FadeInUp from '../animations/FadeInUp';

export default function FolioSingle() {

    const params = useParams();
    const [project, setProject] = useState([]);
    const [portLoading, setPortLoading] = useState(true);

    const fetchSingleProject = async()=>{
        try {
            const res = await getSingleProject(params.id.replaceAll("-", " "));
            setProject(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setPortLoading(false);
        }
    };

    useEffect(()=>{
        fetchSingleProject();
    }, []);

  return (
    <>
        { portLoading ?
            <BreadcrumLoader/>
          :
            <>
                <Breadcrumb title={project?.title} subWithNav="Portfolio" sub2={project?.title}/>
                <section className="folioItemArea commonSection">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12 col-sm-12 col-xs-12">
                                    <div className="folioItem">
                                        {project.multipleImages && project.multipleImages.length !== 0 ?
                                            <Swiper
                                                modules={[Pagination, Autoplay, Navigation]}
                                                pagination={{ clickable: true }}
                                                autoplay={{ delay: 5000, disableOnInteraction: false }}
                                                loop={true}
                                                className="folioSwipe"
                                            >
                                                {project.multipleImages.map((curImg, index) => (
                                                    <SwiperSlide key={index} className="eveCarousel">
                                                    <img src={curImg.url} width="1140" height="600" alt={curImg.filename || `Project image ${index + 1}`}/>
                                                    </SwiperSlide>
                                                ))}
                                            </Swiper>
                                        : null
                                        }
                                        <FadeInUp>
                                            <div className="folioItemContent">
{/* <p>Buddybuys Delivery App is a delivery-service platform based in Kannur, Kerala, India, offering a wide range of locally-sourced products from groceries, fresh produce, and daily essentials to general merchandise delivered directly to customers' homes. The service connects local vendors with buyers, enabling quick, affordable deliveries and emphasising genuine products and strong customer service.</p>
<p>We partnered with Buddybuys to build their end-to-end delivery application using a hybrid stack, Flutter for cross-platform mobile apps and PHP for backend services. Through this collaboration, we transformed Buddybuys into a full-fledged delivery platform with smooth user experience, vendor integration, and scalable backend to support ordering, delivery logistics, and vendor-customer workflows.</p>
<p>Our Contribution:</p>
<ul>
    <li>Cross-Platform Mobile App Development: Built the Buddybuys mobile application using Flutter, delivering performant apps for both Android and iOS with a consistent UI/UX and native-like performance.</li>
    <li>Robust Backend with PHP: Developed a custom PHP backend to handle user registration, vendor management, product catalog, order processing, delivery tracking, and overall business logic.</li>
    <li>Product Catalog & Vendor Integration: Created modules for vendors to list products, manage inventory, and update availability ensuring buyers always see up-to-date stock.</li>
    <li>Order Management & Delivery Workflow: Implemented order placement, checkout, payment options, and a delivery workflow including assignment, status updates, and tracking to ensure timely, reliable deliveries.</li>
    <li>User Experience & Performance Optimization: Ensured smooth performance on mobile devices, quick page loads, efficient backend operations and a user-friendly interface to deliver a reliable customer experience.</li>
</ul>
<p>With Our Flutter and PHP solution, Buddybuys Delivery App now operates as a modern, scalable, and user-friendly delivery marketplace enabling local vendors to reach customers, providing buyers with a convenient way to shop essentials online, and supporting efficient delivery and operations behind the scenes. The collaboration laid the foundation for growth, reliability, and a robust digital presence for Buddybuys.</p> */}
                                                <h2 className="mb-5">{project.title}</h2>
                                                {/* <p className="potCategory"></p> */}
                                                {/* <p className="potCategory">
                                                    {project.service.map((curService, index) => (
                                                        <React.Fragment key={index}>
                                                            {index > 0 && <span>,</span>}
                                                            <NavLink>{curService.label}</NavLink>
                                                        </React.Fragment>
                                                    ))}
                                                </p> */}
                                                <div className="folioItemDesc">
                                                    {project.description[0] === "<" ? <div dangerouslySetInnerHTML={{ __html: project.description }} /> : <p>{project.description}</p>}
                                                </div>
                                            </div>
                                        </FadeInUp>
                                        <div className="clearfix"></div>
                                    </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        }
    </>
  )
}