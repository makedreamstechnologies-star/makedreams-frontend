import { useEffect, useState, useMemo, useRef } from "react";
import { NavLink } from "react-router-dom";
import Breadcrumb from "../../Breadcrumb";
import Loader2 from "../../Loader/Loader2";
import FadeInUp from "../../animations/FadeInUp";
import { getEvent, getMostPopularEve } from "../../../api/databaseApi/eventApi";
import { getEventCategory } from "../../../api/databaseApi/eventsCategoryApi";
import { AnimatePresence, motion } from "framer-motion";

export default function Event() {
    const [events, setEvents] = useState([]);
    const [eventsLoading, setEventsLoading] = useState(true);
    const [categoryList, setCategoryList] = useState([]);
    const [mostViewed, setMostViewed] = useState([]);
    const scrollEventTop = useRef(null);

    const [searchText, setSearchText] = useState("");
    const [activeCategory, setActiveCategory] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await getEvent();
                setEvents(res.data);
            } finally {
                setEventsLoading(false);
            }
        };
        fetchEvents();
    }, []);

    useEffect(() => {
        const getData = async () => {
            try {
                const cats = await getEventCategory();
                const views = await getMostPopularEve();
                setCategoryList(cats.data);
                setMostViewed(views.data);
            } catch (err) {
                console.error(err);
            }
        };
        getData();
    }, []);

    //  FILTERING LOGIC
    const filteredEvents = useMemo(() => {
        return events
            .filter((curEve) =>
                activeCategory === "all"
                    ? true
                    : curEve.category?.key === activeCategory
            )
            .filter((curEve) =>
                curEve.title.toLowerCase().includes(searchText.toLowerCase())
            );
    }, [events, activeCategory, searchText]);

    //  PAGINATION LOGIC
    const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
    const paginatedEvents = filteredEvents.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const changeCategory = (key) => {
        setActiveCategory(key);
        setCurrentPage(1);
    };

    const truncateText = (html, limit) => {
        const text = html.replace(/<[^>]+>/g, "");
        return text.length > limit ? text.substring(0, limit) + "..." : text;
    };

    const didMount = useRef(false);
    useEffect(()=>{
        if (!didMount.current) {
            didMount.current = true;
            return;
        }
        if (scrollEventTop?.current) {
            window.scrollTo({
                top: scrollEventTop.current.offsetTop,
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
            <Breadcrumb title="events" sub2="events" />
            {eventsLoading ?
                <Loader2 />
              :
                <section className="blogSidebarArea commonSection">
                    <div className="container">
                        <FadeInUp>
                            <div className="row">
                                {events && events.length !==0 ?
                                    <>
                                        <div className="col-lg-3 col-sm-4 col-xs-12" ref={scrollEventTop}>
                                            <div className="sidebar">
                                                <FadeInUp>
                                                    <aside className="widget">
                                                        <form action="#" className="widgetForm">
                                                            <input 
                                                                type="text"
                                                                className="form-control"
                                                                placeholder="Search Events..."
                                                                value={searchText}
                                                                onChange={(e) => {
                                                                    setSearchText(e.target.value);
                                                                    setCurrentPage(1);
                                                                }}/>
                                                            <div className="clearfix"></div>
                                                        </form>
                                                    </aside>
                                                </FadeInUp>
                                                <aside className="widget">
                                                    <h4 className="widgetTitle">Categories</h4>
                                                    <ul>
                                                        <li className="filter">
                                                            <p
                                                                className={`filterItem ${activeCategory === "all" ? "active" : ""}`}
                                                                onClick={() => changeCategory("all")}
                                                            >
                                                                All
                                                            </p>
                                                        </li>
                                                        {categoryList.map((curCat) => (
                                                            <li className="filter mt-2" key={curCat.key}>
                                                                <p
                                                                    className={`filterItem ${activeCategory === curCat.key ? "active" : ""}`}
                                                                    onClick={() => changeCategory(curCat.key)}
                                                                >
                                                                    {curCat.label}
                                                                </p>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </aside>
                                                <aside className="widget">
                                                    <h4 className="widgetTitle">Most popular</h4>
                                                    {mostViewed.map((curMV, i) => (
                                                        <div className="sidePost" key={i}>
                                                            <div className="sidePostImg">
                                                                <img
                                                                    src={curMV.singleImage?.url}
                                                                    // src={
                                                                    //     curMV.singleImage?.url ||
                                                                    //     "/images/blogSidebar/widget1.jpg"
                                                                    // }
                                                                    alt="Event's Image"
                                                                    loading="lazy"
                                                                />
                                                            </div>
                                                            <div className="sidePostCont">
                                                                <NavLink to={`/events/${curMV.title.replaceAll(" ", "-")}`}>
                                                                    {curMV.createdOn}
                                                                </NavLink>
                                                                <p>
                                                                    <NavLink to={`/events/${curMV.title.replaceAll(" ", "-")}`}>
                                                                        {curMV.title}
                                                                    </NavLink>
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </aside>
                                            </div>
                                        </div>
                                        <div className="col-lg-8 col-sm-6 col-md-8 col-xs-12 col-lg-offset-1" ref={scrollEventTop}>
                                            {shouldAnimate ? 
                                                <AnimatePresence mode="popLayout">
                                                    {paginatedEvents.map((curEve, idx) => (
                                                        <motion.div
                                                            key={curEve._id || idx}
                                                            layout
                                                            initial={{ opacity: 0, scale: 0.9, y: 15 }}
                                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                                            exit={{ opacity: 0, scale: 0.9, y: -15 }}
                                                            transition={{ duration: 0.4 }}
                                                            className={`singleEvents ${curEve.category.key}`}
                                                        >
                                                            <div className="eventThumb">
                                                                <NavLink to={`/events/${curEve.title.replaceAll(" ", "-")}`}>
                                                                    <img
                                                                        src={curEve.singleImage?.url}
                                                                        alt="Event's Image"
                                                                        loading="lazy"
                                                                    />
                                                                </NavLink>
                                                            </div>
                                                            <div className="eventDet">
                                                                <h4>
                                                                    <NavLink to={`/events/${curEve.title.replaceAll(" ", "-")}`}>
                                                                        {curEve.title}
                                                                    </NavLink>
                                                                </h4>
                                                                {curEve.description.length > 170 ? 
                                                                    curEve.description[0] === "<" ? <p>{truncateText(curEve.description, 170)}</p> : <p>{curEve.description.substring(0, 170)}...</p>
                                                                    :
                                                                    curEve.description[0] === "<" ? <div dangerouslySetInnerHTML={{ __html: curEve.description }} /> : <p>{curEve.description}</p>
                                                                }
                                                                {/* <p>{truncateText(curEve.description, 170)}</p> */}
                                                                <div className="evMeta">
                                                                    <p className="dat">
                                                                        <i className="icon-calendar3"></i>
                                                                        {curEve.createdOn}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </AnimatePresence>
                                                :
                                                paginatedEvents.map((curEve, idx) => (
                                                    <div key={idx} className={`singleEvents ${curEve.category.key} noAnimation`}>
                                                        <div className="eventThumb">
                                                            <NavLink to={`/events/${curEve.title.replaceAll(" ", "-")}`}>
                                                                <img
                                                                    src={curEve.singleImage?.url}
                                                                    alt="Event's Image"
                                                                    loading="lazy"
                                                                />
                                                            </NavLink>
                                                        </div>
                                                        <div className="eventDet">
                                                            <h4>
                                                                <NavLink to={`/events/${curEve.title.replaceAll(" ", "-")}`}>
                                                                    {curEve.title}
                                                                </NavLink>
                                                            </h4>

                                                            <p>{truncateText(curEve.description, 170)}</p>

                                                            <div className="evMeta">
                                                                <p className="dat">
                                                                    <i className="icon-calendar3"></i>
                                                                    {curEve.createdOn}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))
                                            }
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
                                        </div>
                                    </>
                                    :
                                    <FadeInUp>
                                        <div className="singleTesti text-center">
                                            <h2>Coming <span>Soon</span></h2>
                                        </div>
                                    </FadeInUp>
                                }
                            </div>
                        </FadeInUp>
                    </div>
                </section>
            }
        </>
    );
}