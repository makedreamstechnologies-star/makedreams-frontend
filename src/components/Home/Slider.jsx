import { useEffect, useLayoutEffect, useState } from 'react'
import { loadScripts, unloadScripts } from '../../utils/loadScripts';
import { NavLink } from 'react-router-dom';
// import Loader from '../Loader/Loader';

export default function Slider({ handleOnServicesClick }) {

    const [firstLoad, setFirstLoad] = useState(true);
    const isMobile = window.innerWidth <= 991;
    const [scriptLoading, setScriptLoading] = useState(true);
    const scripts = [
        '/js/jquery.themepunch.tools.min.js',
        '/js/jquery.themepunch.revolution.min.js',
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setFirstLoad(false);
        }, 7000);

        return () => clearTimeout(timer);
    }, []);

    // useLayoutEffect(() => {
    //     let isMounted = true;
    //     const initSlider = () => {
    //         if (window.jQuery && window.jQuery.fn.revolution && document.querySelector(".sliderArea")) {
    //             const $ = window.jQuery;
    //             const revs = $('.tp-banner1').revolution({
    //             delay: 6000,
    //             startheight: 656,
    //             startwidth: 1170,
    //             hideThumbs: 200,
    //             thumbWidth: 100,
    //             thumbHeight: 50,
    //             thumbAmount: 5,
    //             navigationType: "bullet",
    //             navigationArrows: "none",
    //             navigationStyle: "round",
    //             touchenabled: "on",
    //             // touchenabled: "off",
    //             onHoverStop: "on",
    //             navOffsetHorizontal: 0,
    //             navOffsetVertical: 20,
    //             shadow: 0,
    //             fullWidth: "on",
    //             fullScreen: "on"
    //             });
    //             revs.bind("revolution.slide.onchange", function (e, data) {
    //             document.querySelector(".sliderArea")?.setAttribute('data-currentslide', 'activRev_' + data.slideIndex);
    //             });
    //             if (isMounted) setScriptLoading(false);
    //             // revInitialized = true;
    //         } else {
    //             console.warn('Revolution plugin not available.');
    //         }
    //     };
    //     loadScripts(scripts)
    //     .then(() => {
    //         initSlider();
    //         // requestIdleCallback?.(initSlider, { timeout: 2000 });
    //     })
    //     .catch(err => {
    //         console.error(err);
    //     });
    //     return () => {
    //         isMounted = false;
    //         if (window.jQuery && window.jQuery.fn.revolution) {
    //             window.jQuery('.tp-banner1').each(function () {
    //                 try {
    //                     if (typeof window.jQuery(this).revkill === 'function') {
    //                         window.jQuery(this).revkill();
    //                         console.log('revkill called');
    //                     }
    //                 } catch (err) {
    //                     console.warn('Error during revkill:', err);
    //                 }
    //             });
    //         }
    //         // unloadScripts();
    //     };
    // }, []);

    // const waitForImages = (container) =>
    //     Promise.all(
    //         [...container.querySelectorAll("img")].map(
    //         img =>
    //             img.complete
    //             ? Promise.resolve()
    //             : new Promise(res => (img.onload = res))
    //         )
    //     );

    useLayoutEffect(() => {
        let destroyed = false;

        // const initSlider = () => {
        //     if (
        //     destroyed ||
        //     !window.jQuery ||
        //     !window.jQuery.fn.revolution ||
        //     !document.querySelector(".tp-banner1")
        //     ) return;

        //     const $ = window.jQuery;

        //     const revs = $('.tp-banner1').revolution({
        //     delay: 6000,
        //     startheight: 656,
        //     startwidth: 1170,
        //     navigationType: "bullet",
        //     navigationArrows: "none",
        //     touchenabled: "on",
        //     fullScreen: "on",
        //     });

        //     revs.on("revolution.slide.onchange", (e, data) => {
        //     document
        //         .querySelector(".sliderArea")
        //         ?.setAttribute("data-currentslide", "activRev_" + data.slideIndex);
        //     });

        //     setScriptLoading(false);
        // };

        const initSlider = () => {
            if (
            destroyed ||
            !window.jQuery ||
            !window.jQuery.fn.revolution ||
            !document.querySelector(".tp-banner1")
            ) return;

            // const $ = window.jQuery;
            // if (window.jQuery && window.jQuery.fn.revolution && document.querySelector(".sliderArea")) {
                const $ = window.jQuery;
                const revs = $('.tp-banner1').revolution({
                delay: 6000,
                // transitionSpeed: isMobile ? 600 : 700,
                startheight: 656,
                startwidth: 1170,
                hideThumbs: 200,
                thumbWidth: 100,
                thumbHeight: 50,
                thumbAmount: 5,
                navigationType: "bullet",
                navigationArrows: "none",
                navigationStyle: "round",
                touchenabled: "on",
                onHoverStop: "on",
                navOffsetHorizontal: 0,
                navOffsetVertical: 20,
                shadow: 0,
                fullWidth: "on",
                fullScreen: "on",
                // fullScreenOffset: "-40px",
                // initialFadeIn: 0
                });
                revs.bind("revolution.slide.onchange", function (e, data) {
                    // if (data.prevslide === 1) {
                    //     revs.revsetoption({
                    //         transitionSpeed: 1000
                    //     });
                    // }
                    document.querySelector(".sliderArea")?.setAttribute('data-currentslide', 'activRev_' + data.slideIndex);
                });
                // if (isMounted) 
                setScriptLoading(false);
                // revInitialized = true;
            // } else {
            //     console.warn('Revolution plugin not available.');
            // }
        };

        const safeInit = async () => {
            const slider = document.querySelector(".tp-banner1");
            if (!slider) return;

            // await waitForImages(slider);
            const firstImg = slider.querySelector("img");
            if (firstImg && !firstImg.complete) {
                await new Promise(res => {
                    firstImg.onload = firstImg.onerror = res;
                });
            }

            initSlider();

            // requestAnimationFrame(() => {
            //     requestAnimationFrame(initSlider);
            // });
        };

        // loadScripts(scripts).then(safeInit);
        requestIdleCallback
        ? requestIdleCallback(() => loadScripts(scripts).then(safeInit))
        : setTimeout(() => loadScripts(scripts).then(safeInit), 0);

        return () => {
            destroyed = true;
            window.jQuery?.(".tp-banner1")?.revkill?.();
            console.log('revkill called');
        };
    }, []);

  return (
    <section className={`sliderArea ${!scriptLoading ? "ready" : ""}`} data-currentslide="activRev_1">
        <div className="tp-banner1">
            {/* {scriptLoading && <Loader/>} */}
            <ul>
                {/* <li data-transition="boxslide" data-slotamount="7" data-masterspeed={firstLoad ? `${isMobile ? "600" : "1000"}` : "1000"}> */}
                {/* <li data-transition="boxslide" data-slotamount="7"> */}
                <li data-transition="boxfade" data-slotamount="7" data-masterspeed="1000">
                    {/* <img src="/images/home1/slider_1.jpg" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="high" loading="eager"/> */}
                    {/* <div className="slideOverlay"></div> */}
                    <img src="/images/home1/slider_3.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="high" loading="eager"/>
                    {/* <img src="/images/home1/slider_1.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="high" loading="eager"/> */}
                    {/* <img src="/images/home1/slider113.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="high" loading="eager"/> */}
                    {/* <img src="/images/home1/slider113.webp" width="1920" height="920" alt="slidebg1" loading="eager" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="high"/> */}
                    <div className="tp-caption lightgrey_divider lft fadeout"
                            data-x="left"
                            data-y="235"
                            // data-speed={firstLoad ? "1100" : "1400"}
                            // data-start={firstLoad ? "1000" : "1300"}
                            data-speed="1300"
                            data-start="1200"
                            data-easing="Power4.easeOut">
                        <p className="redCaption">Dream Big, Build Bigger</p>
                    </div>
                    <div className="tp-caption lightgrey_divider lfr fadeout"
                            data-x="left"
                            data-y="266"
                            // data-speed={firstLoad ? "1100" : "1400"}
                            // data-start={firstLoad ? "1000" : "1300"}
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <h1 className="headCaption">Makedreams<span>Technologies</span></h1>
                    </div>
                    <div className="tp-caption lightgrey_divider lfl fadeout"
                            data-x="left"
                            data-y="395"
                            // data-speed={firstLoad ? "1100" : "1400"}
                            // data-start={firstLoad ? "1000" : "1300"}
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeInOutElastic">
                        <div className="capItalic-div">
                            <p className="capItalic">We turn your digital dreams into reality with scalable web<br/> and mobile solutions, built to accelerate your business.</p>
                            {/* <p className="capItalic">We turn your digital dreams into reality with scalable web and mobile<br/> solutions, built to accelerate your business.</p> */}
                        </div>
                    </div>
                    <div className="tp-caption lightgrey_divider lfb fadeout"
                            data-x="left"
                            data-y="460"
                            // data-speed={firstLoad ? "1100" : "1400"}
                            // data-start={firstLoad ? "1000" : "1300"}
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <NavLink to="/about" className="sliderBtn"><i className="icon-bulb"></i><span>About Us</span></NavLink>
                    </div>
                    <div className="tp-caption lightgrey_divider lft resFix fadeout"
                            data-x="right"
                            data-y="75"
                            // data-speed={firstLoad ? "1100" : "1400"}
                            // data-start={firstLoad ? "1000" : "1300"}
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeOutBack">
                        <div className="sliderImg">
                            <img src="/images/home1/person1.webp" alt="Person's Image" fetchPriority="high" loading="eager"/>
                        </div>
                    </div>
                </li>
                <li data-transition="curtain-3" data-slotamount="7" data-masterspeed="1000">
                    {/* <img src="/images/home1/slider32_test.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="low" loading="lazy"/> */}
                    {/* <img src="/images/home1/slider_test_2.jpg" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="low" loading="lazy"/> */}
                    {/* <div className="slideOverlay"></div> */}
                    <img src="/images/home1/slider_2.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="low" loading="lazy"/>
                    <div className="tp-caption lightgrey_divider lft fadeout"
                            data-x="left"
                            data-y="235"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <p className="redCaption">Innovative Web Solutions</p>
                    </div>
                    <div className="tp-caption lightgrey_divider lfr fadeout"
                            data-x="left"
                            data-y="266"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <h1 className="headCaption">Full-Stack<span>Excellence</span></h1>
                    </div>
                    <div className="tp-caption lightgrey_divider lfl fadeout"
                            data-x="left"
                            data-y="395"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeInOutElastic">
                        <div className="capItalic-div">
                            <p className="capItalic">From custom apps to responsive websites we build with<br/> modern technologies for performance and security.</p>
                            {/* <p className="capItalic">From custom apps to responsive websites we build with modern<br/> technologies for performance and security.</p> */}
                        </div>
                    </div>
                    <div className="tp-caption lightgrey_divider lfb fadeout"
                            data-x="left"
                            data-y="460"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <NavLink to="/portfolio" className="sliderBtn"><i className="icon-bulb"></i><span>Our Work</span></NavLink>
                    </div>
                    <div className="tp-caption lightgrey_divider lft resFix fadeout"
                            data-x="right"
                            data-y="75"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeOutBack">
                        <div className="sliderImg">
                            {/* <img src="/images/bigstock-business-education-and-techno-64155289.jpg" alt="ThemeWar"/> */}
                            {/* <img src="/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg" alt="ThemeWar"/> */}
                            <img src="/images/home1/person2.webp" alt="Person's Image" fetchPriority="low" loading="lazy"/>
                        </div>
                    </div>
                </li>
                <li data-transition="slotslide-horizontal" data-slotamount="7" data-masterspeed="1000">
                    {/* <div className="slideOverlay"></div> */}
                    <img src="/images/home1/slider_5.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="low" loading="lazy"/>
                    {/* <img src="/images/home1/slider_1.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="low" loading="lazy"/> */}
                    <div className="tp-caption lightgrey_divider lft fadeout"
                            data-x="left"
                            data-y="235"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <p className="redCaption">Empowering Mobility</p>
                    </div>
                    <div className="tp-caption lightgrey_divider lfr fadeout"
                            data-x="left"
                            data-y="266"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <h1 className="headCaption">Mobile<span>Innovation</span></h1>
                    </div>
                    <div className="tp-caption lightgrey_divider lfl fadeout"
                            data-x="left"
                            data-y="395"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeInOutElastic">
                        <div className="capItalic-div">
                            <p className="capItalic">We build high-performance Android and iOS apps that<br/> delight users and scale with your business.</p>
                        </div>
                    </div>
                    <div className="tp-caption lightgrey_divider lfb fadeout"
                            data-x="left"
                            data-y="460"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <NavLink to="/portfolio" className="sliderBtn"><i className="icon-bulb"></i><span>Explore Apps</span></NavLink>
                    </div>
                    <div className="tp-caption lightgrey_divider lft resFix fadeout"
                            data-x="right"
                            data-y="75"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeOutBack">
                        <div className="sliderImg">
                            {/* <img src="/images/bigstock-business-technology-holidays-70028743-removebg-preview.png" alt="ThemeWar"/> */}
                            {/* <img src="/images/bigstock-business-education-and-techno-64155289.jpg" alt="ThemeWar"/> */}
                        </div>
                    </div>
                </li>
                {/* <li data-transition="boxfade" data-slotamount="7" data-masterspeed="1000"> */}
                <li data-transition="boxslide" data-slotamount="7" data-masterspeed="1000">
                    {/* <div className="slideOverlay"></div> */}
                    <img src="/images/home1/slider5.png" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="low" loading="lazy"/>
                    {/* <img src="/images/home1/slider_4.webp" alt="slidebg1" data-bgfit="cover" data-bgposition="left top" data-bgrepeat="no-repeat" fetchPriority="low" loading="lazy"/> */}
                    <div className="tp-caption lightgrey_divider lft fadeout"
                            data-x="left"
                            data-y="235"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <p className="redCaption">Seamless Integration</p>
                    </div>
                    <div className="tp-caption lightgrey_divider lfr fadeout"
                            data-x="left"
                            data-y="266"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <h1 className="headCaption">Cloud & API<span>Power</span></h1>
                    </div>
                    <div className="tp-caption lightgrey_divider lfl fadeout"
                            data-x="left"
                            data-y="395"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeInOutElastic">
                        <div className="capItalic-div">
                            <p className="capItalic">Connect, automate, and scale with cloud solutions and APIs<br/> that boost efficiency and security.</p>
                        </div>
                    </div>
                    <div className="tp-caption lightgrey_divider lfb fadeout"
                            data-x="left"
                            data-y="460"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="Power4.easeOut">
                        <NavLink to="#" onClick={handleOnServicesClick} className="sliderBtn"><i className="icon-bulb"></i><span>Our Services</span></NavLink>
                    </div>
                    <div className="tp-caption lightgrey_divider lft resFix fadeout"
                            data-x="right"
                            data-y="75"
                            data-speed="1400"
                            data-start="1300"
                            data-easing="easeOutBack">
                        <div className="sliderImg">
                            {/* <img src="/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg" alt="ThemeWar"/> */}
                        </div>
                    </div>
                </li>
            </ul>
        </div>
    </section>
  )
}