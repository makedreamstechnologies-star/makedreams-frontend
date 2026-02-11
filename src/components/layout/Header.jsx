import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {

    const [lastScroll, setLastScroll] = useState(0);
    const [dropMenuClick, setDropMenuClick] = useState(false);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 991);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 991);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleDropMenu = ()=>{
        setDropMenuClick(true);
        setTimeout(() => {
            setDropMenuClick(false);
        }, 1500);
    }

    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => {
            const current = window.scrollY;
            const threshold = isMobile ? 230 : 80;
            // Scroll Down → Fix header only once we pass threshold
            if (current > threshold && current > lastScroll + 5) {
                setScrolled(true);
            }
            // Scroll Up → Remove fixed only when fully above threshold
            else if (current < threshold - 20 && current < lastScroll - 5) {
                setScrolled(false);
            }
            setLastScroll(current);
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, [lastScroll]);

    useEffect(()=>{
        if (!window.jQuery) return;
        const $ = window.jQuery;
        // const isMobile = $(window).width() <= 991;

        // Remove all old event listeners
        $(".menuButton").off("click");
        $("ul li").off("click");
        $("ul li.hasChild").off("click");
        $("ul li.hasNoChild").off("click");

        // Highlight active menu item
        $("ul li").on("click", function () {
            $("ul li").removeClass("active");
            $(this).addClass("active");
        });

        // Toggle main mobile menu
        $(".menuButton").on("click", function () {
            $(".mainMenu > ul, .innerMenu > ul").slideToggle("slow");
            $(this).toggleClass("active");
        });

        if (isMobile) {
            // $("ul li.hasChild > a").on("click", function (e) {
            //     e.preventDefault();
            //     $(this).next(".dropSub, .dropMenu").slideToggle("slow");
            // });

            $("ul li.hasChild").on("click", function (e) {
                if ($(e.target).closest(".dropSub, .dropMenu").length) return;
                e.preventDefault();
                e.stopPropagation();
                $(this).children(".dropSub, .dropMenu").slideToggle("slow");
            });

            $("ul li.hasNoChild").on("click", function () {
                $(".mainMenu > ul, .innerMenu > ul").slideUp("slow");
                $(".menuButton").removeClass("active");
                $("ul li.hasChild > a").next(".dropSub, .dropMenu").slideUp("slow");
                // $(".dropSub, .dropMenu").slideUp("slow");
            });
        }

        // Cleanup for React unmount
        return () => {
            $(".menuButton").off("click");
            $("ul li").off("click");
            $("ul li.hasChild").off("click");
            $("ul li.hasNoChild").off("click");
        };
    }, []);

    useEffect(() => {
        if (scrolled && isMobile) {
            document.body.classList.add("hasFixedHeader");
        } else {
            document.body.classList.remove("hasFixedHeader");
        }
    }, [scrolled]);

  return (
    <header className={`headerArea ${scrolled ? "headerFix animated fadeInUp1" : ""}`}>
        <div className="container">
            <div className="logo pull-left logo_left">
                <div className="logoImg">
                    <NavLink to="/">
                        <img src="/images/MAKEDREAMS-logotype.webp" width="180" height="40" alt="Makedreams Logo"/>
                    </NavLink>
                </div>
            </div>
            <nav className="mainMenu pull-right">
                <div className="menuButton hidden-lg hidden-md">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className="header_ul">
                    <li className="hasNoChild"><NavLink to="/">Home</NavLink></li>
                    <li className={`hasChild ${dropMenuClick ? "dropMenuClick" : ""}`}>
                        <NavLink to="/about">About</NavLink>
                        <ul className="dropMenu">
                            <li className="hasNoChild"><NavLink to="/about" onClick={handleDropMenu}>About Us</NavLink></li>
                            <li className="hasNoChild"><NavLink to="/team" onClick={handleDropMenu}>Team</NavLink></li>
                            <li className="hasNoChild"><NavLink to="/events" onClick={handleDropMenu}>Events</NavLink></li>
                        </ul>
                    </li>
                    <li className="hasNoChild"><NavLink to="/portfolio">Portfolio</NavLink></li>
                    <li className="hasNoChild"><NavLink to="/blogs">Blogs</NavLink></li>
                    <li className="hasNoChild"><NavLink to="/case-studies">Case Studies</NavLink></li>
                    <li className="hasNoChild"><NavLink to="/careers">Careers</NavLink></li>
                    <li className="hasNoChild"><NavLink to="/contact">Contact</NavLink></li>
                </ul>
            </nav>
            <div className="clearfix"></div>
        </div>
    </header>
  )
}