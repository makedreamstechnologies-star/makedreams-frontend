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
                                                        {curImg?.url ?
                                                            <img src={curImg.url} width="1140" height="600" alt={curImg.filename || `Project image ${index + 1}`}/>
                                                            :
                                                            <img src={`${import.meta.env.VITE_API_KEY}/${curImg.path}`} width="1140" height="600" alt={curImg.filename || `Project image ${index + 1}`}/>
                                                        }
                                                    </SwiperSlide>
                                                ))}
                                            </Swiper>
                                        : null
                                        }
                                        <FadeInUp>
                                            <div className="folioItemContent">
                                                <h2 className="mb-5">{project.title}</h2>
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