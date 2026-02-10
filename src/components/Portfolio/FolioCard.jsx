import { motion } from 'framer-motion';
import HoverDir from '../animations/HoverDir';
import { NavLink } from 'react-router-dom';
import React, { useEffect, useState } from 'react';

export default function FolioCard({ curProj, animate }) {
    const [isHover, setIsHover] = useState(null);
    const Wrapper = animate ? motion.div : "div";
    const wrapperProps = animate ?
        {
            layout: true,
            initial: { opacity: 0, scale: 0.9, y: 20 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.9, y: -20 },
            transition: { duration: 0.3 },
        }
      :
        {}

    const [isMobile, setIsMobile] = useState(window.innerWidth < 767);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

  return (
    <div className={`col-lg-4 col-sm-4 col-xs-12 text-center customFolio me-0 ${Array.isArray(curProj.service) ? curProj.service.map(s => s.key).join(' ') : ''}`}>
        <Wrapper {...wrapperProps}>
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
                        {curProj.logo?.url ?
                            <img src={curProj.logo.url} alt={curProj.logo?.filename || "Project image"}  loading="lazy"/>
                            :
                            <img src={`${import.meta.env.VITE_API_KEY}/${curProj.logo.path}`} alt={curProj.logo?.filename || "Project image"}  loading="lazy"/>
                        }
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
        </Wrapper>
    </div>
  )
}
