import { NavLink } from "react-router-dom";
import FadeInUp from "../animations/FadeInUp";
import { useEffect, useState } from "react";
import Subscribe from "../Subscribe";

function isBusinessOpen() {

    const now = new Date();
    const timedParts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "numeric",
        hour12: false
        }).formatToParts(now).reduce((acc, part) => {
        if (part.type === "hour") acc.hour = Number(part.value);
        if (part.type === "minute") acc.minute = Number(part.value);
        return acc;
    }, {});

    const nowIST = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        timedParts.hour,
        timedParts.minute,
        0
    );

    const currentMinutes = nowIST.getHours() * 60 + nowIST.getMinutes();
    const openMinutes = 9*60 + 30;
    const closeMinutes = 18*60 + 30;
    
    return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
};

export default function Footer() {

    const [openOrClosed, setOpenOrClosed] = useState(isBusinessOpen());
    const [isMediumScreen, setIsMediumScreen] = useState(window.innerWidth <= 1199);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);

    useEffect(() => {
        const handleResize = () => {
            setIsMediumScreen(window.innerWidth <= 1199);
            setIsMobile(window.innerWidth <= 767);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(()=>{
        // const checkStatus = ()=>{
        //     const now = new Date();

        //     const openTime = new Date(
        //         now.getFullYear(),
        //         now.getMonth(),
        //         now.getDate(),
        //         9,
        //         30,
        //         0
        //     );
        //     const closeTime = new Date(
        //         now.getFullYear(),
        //         now.getMonth(),
        //         now.getDate(),
        //         18,
        //         30,
        //         0
        //     );
        //     setOpenOrClosed(now >= openTime && now <= closeTime);
        // }
        // checkStatus();
        const interval = setInterval(() => {
            setOpenOrClosed(isBusinessOpen());
        }, 60000);
        return ()=> clearInterval(interval);
    }, [])

  return (
    <footer className="footerArea">
        <section className="footerTop commonSection">
            {/* <div className="overlay"></div> */}
            <div className="container">
                <div className="row">
                    <div className={`col-lg-3 col-sm-6 col-xs-12 ${isMediumScreen ? "mb-5" : ""} ${isMobile ? "text-center" : ""}`}>
                        <div className="footerLogo">
                            <FadeInUp>
                                <NavLink to="/">
                                    <img src="/images/MAKEDREAMS-logotype-white.webp" width="263" height="59" alt="Makedreams Logo"/>
                                </NavLink>
                            </FadeInUp>
                        </div>
                        <div className="footerContent2" style={{marginTop: `${isMobile ? "30px" : "20px"}`}}>
                            <FadeInUp>
                                <h3>Follow Us:</h3>
                            </FadeInUp>
                            <FadeInUp delay={0.4}>
                                <NavLink className={`footerLink facebook ${isMobile ? "" : "me-4"}`} to={import.meta.env.VITE_FACEBOOK_LINK} aria-label="Facebook link" target="_blank"><i className="fa fa-facebook"></i></NavLink>
                                <NavLink className={`footerLink instagram ${isMobile ? "ms-4 me-4" : "me-4"}`} to={import.meta.env.VITE_INSTAGRAM_LINK} aria-label="Instagram link" target="_blank"><i className="fa fa-instagram"></i></NavLink>
                                <NavLink className={`footerLink linkedin ${isMobile ? "" : "me-4"}`} to={import.meta.env.VITE_LINKEDIN_LINK} aria-label="Linkedin link" target="_blank"><i className="fa fa-linkedin"></i></NavLink>
                            </FadeInUp>
                        </div>
                    </div>
                    <div className={`col-lg-3 col-sm-6 col-xs-12 ${isMediumScreen ? "mb-5" : ""} ${isMobile ? "text-center" : ""}`}>
                        <div className="footerContent2">
                            <FadeInUp>
                                <h3>Office:</h3>
                            </FadeInUp>
                            <FadeInUp delay={0.4}>
                                <p>{import.meta.env.VITE_COMPANY_ADDRESS}</p>
                            </FadeInUp>
                        </div>
                        {/* <div className="footerContent2">
                            <FadeInUp delay={0.4}>
                                <h3>Time: 9:30am to 6:30pm</h3>
                            </FadeInUp>
                        </div>
                        <div className="footerContent2">
                            <FadeInUp delay={0.45}>
                                <h3 className={openOrClosed ? "openTime" : "closeTime"}>{openOrClosed ? "Open" : "Closed"}</h3>
                            </FadeInUp>
                        </div> */}
                    </div>
                    <div className={`col-lg-3 col-sm-6 col-xs-12 ${isMediumScreen ? "mb-5" : ""} ${isMobile ? "text-center" : ""}`}>
                        <div className="footerContent2">
                            <FadeInUp>
                                <h3>Contact:</h3>
                            </FadeInUp>
                            <FadeInUp delay={0.4}>
                                <p>Ph : {import.meta.env.VITE_COMPANY_NUMBER}</p>
                            </FadeInUp>
                            <FadeInUp delay={0.45}>
                                <a className="text-wrap" href={`mailto:${import.meta.env.VITE_COMPANY_EMAIL}`}>{import.meta.env.VITE_COMPANY_EMAIL}</a>
                            </FadeInUp>
                        </div>
                        <div className="footerContent2">
                            <FadeInUp delay={0.4}>
                                <h3>Time: 9:30am to 6:30pm</h3>
                            </FadeInUp>
                            <FadeInUp delay={0.45}>
                                <h3 className={openOrClosed ? "openTime" : "closeTime"}>{openOrClosed ? "Open" : "Closed"}</h3>
                            </FadeInUp>
                        </div>
                    </div>
                    <div className={`col-lg-3 col-sm-6 col-xs-12 ${isMediumScreen ? "mb-5" : ""} ${isMobile ? "text-center" : ""}`}>
                        {/* <div className="footerContent2">
                            <FadeInUp delay={0.4}>
                                <h3>Time: 9:30am to 6:30pm</h3>
                            </FadeInUp>
                        </div>
                        <div className="footerContent2">
                            <FadeInUp delay={0.45}>
                                <h3 className={openOrClosed ? "openTime" : "closeTime"}>{openOrClosed ? "Open" : "Closed"}</h3>
                            </FadeInUp>
                        </div> */}
                        <div className="footerContent2">
                            <FadeInUp>
                                <Subscribe/>
                            </FadeInUp>
                            {/* <FadeInUp>
                                <iframe
                                    width="100%"
                                    height={isMobile ? "250px" : "180px"}
                                    // height="217px"
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                    // src="https://www.google.com/maps?q=19.953875373285392,73.76669537274853&z=20&output=embed">
                                    // src="https://www.google.com/maps?q=19.953884697503334,73.76669364723887&z=20&output=embed">
                                    src={`https://www.google.com/maps?q=${import.meta.env.VITE_LATITUDE_LONGITUDE}&z=20&output=embed`}>
                                </iframe>
                            </FadeInUp> */}
                        </div>
                    </div>
                    <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                        <div className="footerContent2 pb-0">
                            <FadeInUp delay={0.45}>
                                <div className="copyRight">
                                    <p className="pb-0">&copy; {new Date().getFullYear()} Makedreams Technologies. All rights reserved.</p>
                                </div>
                            </FadeInUp>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </footer>
  )
}