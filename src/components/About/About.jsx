import Skill from '../Home/Skill/Skill'
import Breadcrumb from '../Breadcrumb'
import ZoomIn from '../animations/ZoomIn'
import InstagramFeed from '../InstagramFeed'
import { useRef, useState } from 'react'

export default function About() {

    const data = [
        {
            _id: 1,
            title: "Web Development",
            heading: "One",
            description:
                <> 
                    <p>
                        We craft fast, secure, and scalable web applications tailored to meet unique business needs. 
                        Our development process focuses on clean code, modern frameworks, and user-first experiences that 
                        drive engagement and deliver measurable results.
                    </p>
                    <p>
                        Whether you need a custom platform, eCommerce system, or a powerful business application, 
                        we ensure seamless functionality, responsive design, and flawless performance across all devices.
                    </p>
                </>
        },
        {
            _id: 2,
            title: "Mobile App Development",
            heading: "Two",
            description:
                <> 
                    <p>
                        We build high-performance mobile applications that bring your ideas to life on Android and iOS. 
                        Our apps are optimized for speed, usability, and long-term scalability using the latest technologies 
                        like Flutter and native solutions.
                    </p>
                    <p>
                        From concept to deployment, we focus on the perfect blend of design, functionality, 
                        and user experience to keep your customers engaged and connected.
                    </p>
                </>
        },
        {
            _id: 3,
            title: "API Development & Integration",
            heading: "Three",
            description:
                <> 
                    <p>
                        We build robust APIs that connect applications, automate processes, and enhance system performance. 
                        Our integration expertise ensures smooth communication between platforms, improving efficiency 
                        and unlocking new functionality for your business.
                    </p>
                    <p>
                        From third-party integrations to custom API development, we deliver secure and scalable solutions.
                    </p>
                </>
        },
        {
            _id: 4,
            title: "E-Commerce Development",
            heading: "Four",
            description:
                <> 
                    <p>
                        We create powerful e-commerce platforms designed to boost conversions and deliver seamless 
                        shopping experiences. Using Magento, WooCommerce, Shopify, and custom solutions, we help brands 
                        scale confidently online.
                    </p>
                    <p>
                        From product management to secure payments, we ensure your store performs flawlessly.
                    </p>
                </>
        },
        {
            _id: 5,
            title: "Product Maintenance",
            // title: "Software Maintenance & Support",
            heading: "Five",
            description:
                <> 
                    <p>
                        Our support team ensures your digital products run smoothly with continuous updates, bug fixes, 
                        performance optimization, and feature enhancements.
                    </p>
                    <p>
                        We keep your systems secure, efficient, and aligned with the evolving needs of your business.
                    </p>
                </>
        },
    ];

    const [activeId, setActiveId] = useState(1);
    const [transitioningId, setTransitioningId] = useState(null);
    const contentRefs = useRef({});

    const handleToggle = (id) => {
        // If clicking the same item → collapse it
        if (activeId === id) {
            startCollapseAnimation(id, false);
            return;
        }

        // If another panel is open → collapse it first
        if (activeId) {
            startCollapseAnimation(activeId, false, () => {
                startCollapseAnimation(id, true);
            });
        } else {
            startCollapseAnimation(id, true);
        }
    };

    const startCollapseAnimation = (id, opening, callback) => {
        const el = contentRefs.current[id];

        if (!el) {
            setActiveId(opening ? id : false);
            callback && callback();
            return;
        }

        setTransitioningId(id);

        if (opening) {
            el.style.height = "0px";

            requestAnimationFrame(() => {
                el.style.height = el.scrollHeight + "px";
            });

            setTimeout(() => {
                el.style.height = "";
                setTransitioningId(null);
                setActiveId(id);
                callback && callback();
            }, 350);
        } else {
            el.style.height = el.scrollHeight + "px";

            requestAnimationFrame(() => {
                el.style.height = "0px";
            });

            setTimeout(() => {
                el.style.height = "";
                setTransitioningId(null);
                setActiveId(false);
                callback && callback();
            }, 350);
        }
    };

  return (
    <>
        <Breadcrumb title="about us" sub2="about us"/>
        <section className="aboutArea commonSection">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 col-sm-6 col-xs-12 text-left">
                        <ZoomIn>
                            <div className="aboutImg">
                                <img src="/images/about/about_image.webp" width="555" height="370" alt=""/>
                            </div>
                            <p className="mb-3">
                                At Makedreams Technologies, we specialize in building modern, user-centric digital products that empower businesses to grow. Our team combines creativity with cutting-edge technology to deliver solutions that are efficient, scalable, and visually engaging.
                            </p>
                            <p>
                                From concept to deployment, we focus on understanding our clients' goals, ensuring every product reflects their vision and delivers real business value. With experience across multiple industries, we create digital experiences that stand out and perform.
                            </p>
                            <ul className="featuresList">
                                <li>Delivering high-quality digital solutions</li>
                                <li>Transparent communication and agile workflow</li>
                                <li>Experienced team of designers and developers</li>
                                <li>On-time project delivery</li>
                                <li>Long-term client partnerships</li>
                                <li>Cloud & Deployment Solutions</li>
                            </ul>
                        </ZoomIn>
                    </div>
                    <div className="col-lg-6 col-sm-6 col-xs-12 text-left">
                        <ZoomIn delay={0.35}>
                            <div className="panel-group myAccordion" id="accordion" role="tablist">
                                {data.map((curData, index)=>{
                                    const isActive = activeId === curData._id
                                    const isTransitioning = transitioningId === curData._id;
                                    let collapseClass = "panel-collapse";
                                    if (isTransitioning) collapseClass += " collapsing";
                                    else if (isActive) collapseClass += " collapse in";
                                    else collapseClass += " collapse";
                                    return (
                                        <div className="panel panel-default" key={index}>
                                            <div className="panel-heading" role="tab" id={`heading${curData.heading}`}>
                                                <h4 className="panel-title">
                                                    <a className={`${!isActive ? "collapsed" : ""}`} onClick={()=>handleToggle(curData._id)} aria-expanded={!isActive ? "false" : "true"} style={{cursor: "pointer"}}>{curData.title}</a>
                                                </h4>
                                            </div>
                                            <div id="collapseOne" className={collapseClass} ref={el => (contentRefs.current[curData._id] = el)} aria-labelledby={`heading${curData.heading}`} role="tabpanel">
                                                <div className="panel-body">
                                                    {(activeId === curData._id || transitioningId  === curData._id) ? curData.description : null}
                                                    {/* {(isActive || isTransitioning) ? curData.description : null} */}
                                                    {/* <p>{isActive && curData.description1}</p>
                                                    <p>{isActive && curData.description2}</p> */}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </ZoomIn>
                    </div>
                </div>
            </div>
        </section>
        {/* <Skill/> */}
        {/* <InstagramFeed/> */}
    </>
  )
}