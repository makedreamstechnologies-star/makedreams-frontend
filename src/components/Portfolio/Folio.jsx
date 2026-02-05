import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion';
import { getProject } from '../../api/databaseApi/portfolioApi';
import Loader2 from '../Loader/Loader2';
import FadeInUp from '../animations/FadeInUp';
import { getPortService } from '../../api/databaseApi/portServicesApi';
import HoverDir from '../animations/HoverDir';
import Breadcrumb from '../Breadcrumb';
// import FolioCard from './FolioCard';

export default function Folio() {

    const [portfolio, setPortfolio] = useState([]);
    const [portLoading, setPortLoading] = useState(true);
    const [isHover, setIsHover] = useState(null);
    const scrollPortTop = useRef(null);
    const [serviceItem, setServiceItem] = useState([]);  
    const [isMobile, setIsMobile] = useState(window.innerWidth < 767);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(()=>{
        fetchPortfolio();
    }, []);

    // const [searchText, setSearchText] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    const fetchPortfolio = useCallback(async () => {
        try {
            const res = await getProject();
            const resPortSer = await getPortService();
            setServiceItem(resPortSer.data);
            setPortfolio(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setPortLoading(false);
        }
    }, [getProject]);

    useEffect(() => {
        fetchPortfolio();
    }, []);

    //  FILTERING LOGIC
    const filteredEvents = useMemo(() => {
        return portfolio
            .filter((curProj) =>
                activeCategory === "all"
                    ? true
                    : curProj.service?.some(s => s.key === activeCategory)
            )
            .filter((curProj) =>
                curProj.title.toLowerCase()
            );
    }, [portfolio, activeCategory]);

    //  PAGINATION LOGIC
    const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
    const paginatedProj = filteredEvents.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const changeCategory = (key) => {
        setActiveCategory(key);
        setCurrentPage(1);
    };

    const didMount = useRef(false);
    useEffect(()=>{
        if (!didMount.current) {
            didMount.current = true;
            return;
        }
        if (scrollPortTop?.current) {
            window.scrollTo({
                top: scrollPortTop.current.offsetTop,
                behavior: 'smooth'
            });
        }
    }, [currentPage]);

    const [shouldAnimate, setShouldAnimate] = useState(true);

    useEffect(()=>{
        const handleResize = ()=>{
            setShouldAnimate(window.innerWidth >= 490);
        }

        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

  return (
    <>
        <Breadcrumb title="Portfolio" sub2="Portfolio"/>
        {portLoading ?
            <Loader2/>
          :
            <section className="portfolioArea commonSection folioPage2">
                <div className="container">
                    <div className="row">
                        {portfolio && portfolio.length !==0 ?
                            <FadeInUp>
                                <div className="col-lg-12 col-sm-12 col-xs-12">
                                    <ul className="folioBtn text-center">
                                        <li 
                                            className={`filter ${activeCategory === "all" ? "active" : ""}`}
                                            onClick={() => changeCategory("all")}
                                        >
                                            All
                                        </li>
                                        {serviceItem.map((curSItem, index) => (
                                            <li 
                                                className={`filter ${activeCategory === curSItem.key ? "active" : ""}`}
                                                onClick={() => changeCategory(curSItem.key)}
                                                key={index}
                                            >
                                                {curSItem.label}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </FadeInUp>
                        :
                            <FadeInUp>
                                <div className="singleTesti text-center">
                                    <h2>Coming <span>Soon</span></h2>
                                </div>
                            </FadeInUp>
                        }
                    </div>
                    <FadeInUp>
                        <div className="d-flex flex-wrap justify-content-center" ref={scrollPortTop}>
                        {/* <div className="d-flex flex-wrap justify-content-around" ref={scrollPortTop}> */}
                        {/* <div className="row customHeadFolio" ref={scrollPortTop}> */}
                        {/* <div className="row row-cols-4 d-flex justify-content-center gap-0 column-gap-4 mt-3 p-0" ref={scrollPortTop}> */}
                            {/* {shouldAnimate ?
                                <AnimatePresence mode="popLayout">
                                    {paginatedProj.map((curProj, index) => {
                                        return (
                                            <FolioCard key={index} curProj={curProj} animate={true}/>
                                        )
                                    })}
                                </AnimatePresence>
                                :
                                paginatedProj.map((curProj, index) => {
                                    return (
                                        <FolioCard key={index} curProj={curProj} animate={false}/>
                                    )
                                })
                            } */}
                            {shouldAnimate ?
                                <AnimatePresence mode="popLayout">
                                    {paginatedProj.map((curProj, index) => {
                                        return (
                                            <div className={`col-lg-4 col-sm-4 col-xs-12 text-center customFolio me-0 ${Array.isArray(curProj.service) ? curProj.service.map(s => s.key).join(' ') : ''}`} key={index}>
                                                <motion.div
                                                    layout
                                                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: -20 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <HoverDir
                                                        className="folioImg customImg2"
                                                        overlay={
                                                            <div className="folioHover2">
                                                                <div className="customDesc">
                                                                    {curProj.summary && curProj.summary.length > 180 ?
                                                                        <p>{curProj.summary.substring(0, 180)}...</p>
                                                                    :
                                                                        <p>{curProj.summary}</p>
                                                                    }
                                                                </div>
                                                            </div>
                                                        }
                                                    >
                                                        {curProj.logo ? (
                                                            <div className="p-3 bg-white">
                                                                <img src={curProj.logo.url} alt="Project title" loading="lazy"/>
                                                            </div>
                                                        ) : (
                                                            <div className="p-3 defaultImg">
                                                                <div className="centeredTextImg">{curProj.title}</div>
                                                            </div>
                                                        )}
                                                    </HoverDir>
                                                    <div className="portfolioDetails customPortfolioDetails ps-0 pe-0">
                                                        {isMobile ?
                                                            <h3><NavLink to={`/portfolio/${curProj.title.replaceAll(" ", "-")}`}>{curProj.title}</NavLink></h3>
                                                        :
                                                            (curProj.title.length > 14 ?
                                                                <h3 onMouseEnter={() => setIsHover(curProj._id)} onMouseLeave={() => setIsHover(null)}>
                                                                    <NavLink
                                                                        to={`/portfolio/${curProj.title.replaceAll(" ", "-")}`}
                                                                        className="marquee"
                                                                    >
                                                                        {isHover === curProj._id ? 
                                                                            <div className="marquee-inner">
                                                                                <span>{curProj.title}</span>
                                                                                <span>{curProj.title}</span>
                                                                            </div>
                                                                        :
                                                                            <div>{curProj.title.substring(0, 14)}...</div>
                                                                        }
                                                                    </NavLink>
                                                                </h3>
                                                            :
                                                                <h3><NavLink to={`/portfolio/${curProj.title.replaceAll(" ", "-")}`}>{curProj.title}</NavLink></h3>
                                                            )
                                                        }
                                                        <p className="potCategory">
                                                            {curProj.service.map((curService, index) => (
                                                            <React.Fragment key={index}>
                                                                {index > 0 && <span>,</span>}
                                                                <span>{curService.label}</span>
                                                            </React.Fragment>
                                                            ))}
                                                        </p>
                                                        <div className="clearfix"></div>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        )
                                    })}
                                </AnimatePresence>
                                : 
                                paginatedProj.map((curProj, index) => {
                                    return (
                                        <div className={`col-lg-4 col-sm-4 col-xs-12 text-center customFolio me-0 ${Array.isArray(curProj.service) ? curProj.service.map(s => s.key).join(' ') : ''}`} key={index}>
                                            <motion.div
                                                layout
                                                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <HoverDir
                                                    className="folioImg customImg2"
                                                    overlay={
                                                        <div className="folioHover2">
                                                            <div className="customDesc">
                                                                {curProj.summary && curProj.summary.length > 180 ?
                                                                    <p>{curProj.summary.substring(0, 180)}...</p>
                                                                :
                                                                    <p>{curProj.summary}</p>
                                                                }
                                                            </div>
                                                        </div>
                                                    }
                                                >
                                                    {curProj.logo ? (
                                                        <div className="p-3 bg-white">
                                                            <img src={curProj.logo.url} alt="Project title" loading="lazy"/>
                                                        </div>
                                                    ) : (
                                                        <div className="p-3 defaultImg">
                                                            <div className="centeredTextImg">{curProj.title}</div>
                                                        </div>
                                                    )}
                                                </HoverDir>
                                                <div className="portfolioDetails customPortfolioDetails ps-0 pe-0">
                                                    {isMobile ?
                                                        <h3><NavLink to={`/portfolio/${curProj.title.replaceAll(" ", "-")}`}>{curProj.title}</NavLink></h3>
                                                    :
                                                        (curProj.title.length > 14 ?
                                                            <h3 onMouseEnter={() => setIsHover(curProj._id)} onMouseLeave={() => setIsHover(null)}>
                                                                <NavLink
                                                                    to={`/portfolio/${curProj.title.replaceAll(" ", "-")}`}
                                                                    className="marquee"
                                                                >
                                                                    {isHover === curProj._id ? 
                                                                        <div className="marquee-inner">
                                                                            <span>{curProj.title}</span>
                                                                            <span>{curProj.title}</span>
                                                                        </div>
                                                                    :
                                                                        <div>{curProj.title.substring(0, 14)}...</div>
                                                                    }
                                                                </NavLink>
                                                            </h3>
                                                        :
                                                            <h3><NavLink to={`/portfolio/${curProj.title.replaceAll(" ", "-")}`}>{curProj.title}</NavLink></h3>
                                                        )
                                                    }
                                                    <p className="potCategory">
                                                        {curProj.service.map((curService, index) => (
                                                        <React.Fragment key={index}>
                                                            {index > 0 && <span>,</span>}
                                                            <span>{curService.label}</span>
                                                        </React.Fragment>
                                                        ))}
                                                    </p>
                                                    <div className="clearfix"></div>
                                                </div>
                                            </motion.div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        {totalPages > 1 && (
                            <div className="col-lg-12 text-center">
                                <ul className="defaultPagi">
                                    <li>
                                        <button
                                            disabled={currentPage === 1}
                                            onClick={() => setCurrentPage((p) => p - 1)}
                                        >
                                            <i className="fa fa-angle-left"></i>
                                        </button>
                                    </li>

                                    {Array.from({ length: totalPages }).map((_, i) => (
                                        <li
                                            key={i}
                                            className={currentPage === i + 1 ? "active" : ""}
                                        >
                                            <button
                                                onClick={() => setCurrentPage(i + 1)}
                                            >
                                                {i + 1}
                                            </button>
                                        </li>
                                    ))}

                                    <li>
                                        <button
                                            disabled={currentPage === totalPages}
                                            onClick={() => setCurrentPage((p) => p + 1)}
                                        >
                                            <i className="fa fa-angle-right"></i>
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </FadeInUp>
                </div>
            </section>
        }
    </>
  )
}