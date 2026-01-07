import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Header() {

    // const [menuOpen, setMenuOpen] = useState(false);
    // const [activeItem, setActiveItem] = useState(null);
    // const [openDropdown, setOpenDropdown] = useState(null);

    const [lastScroll, setLastScroll] = useState(0);
    const isMobile = window.innerWidth <= 991;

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

    // useEffect(()=>{
    //     const onScroll = ()=>{
    //         isMobile ? setScrolled(window.scrollY > 230) : setScrolled(window.scrollY > 80)
    //         // setScrolled(window.scrollY > 500)
    //     }
    //     window.addEventListener("scroll", onScroll);
    //     return ()=> window.removeEventListener("scroll", onScroll);
    // }, []);

    // const toggleMenu = () => {
    //     setMenuOpen(prev => !prev);
    // };

    // const handleParentClick = (index, e) => {
    //     if (!isMobile) return;   // Only mobile behavior
    //     e.preventDefault();
    //     setOpenDropdown(openDropdown === index ? null : index);
    // };

    // const handleItemClick = (index) => {
    //     setActiveItem(index);

    //     if (isMobile) {
    //         setMenuOpen(false);
    //         setOpenDropdown(null);
    //     }
    // };

    useEffect(()=>{
        if (!window.jQuery) return;
        const $ = window.jQuery;
        const isMobile = $(window).width() <= 991;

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
    },[]);

    useEffect(() => {
        if (scrolled && isMobile) {
            document.body.classList.add("hasFixedHeader");
        } else {
            document.body.classList.remove("hasFixedHeader");
        }
    }, [scrolled]);

  return (
    <header className={`headerArea ${scrolled ? "headerFix animated fadeInUp1" : ""}`}>
        <div className="logo pull-left logo_left">
            <div className="logoImg">
                <NavLink to="/">
                    <img src="/images/MAKEDREAMS-logotype.webp" width="180" height="40" alt="Makedreams Logo"/>
                </NavLink>
            </div>
        </div>
        <nav className="mainMenu pull-left">
            <div
                className="menuButton hidden-lg hidden-md"
                // className={`menuButton hidden-lg hidden-md ${menuOpen ? "active" : ""}`}
                // onClick={toggleMenu}
            >
                <span></span>
                <span></span>
                <span></span>
            </div>

            {/* <ul className={`header_ul ${menuOpen ? "open" : ""}`}>
                {[
                    { label: "Home", to: "/", child: null },
                    {
                        label: "About",
                        to: "/about",
                        child: [
                            { label: "About Us", to: "/about" },
                            { label: "Team", to: "/team" },
                            { label: "Events", to: "/events" },
                        ],
                    },
                    { label: "Portfolio", to: "/portfolio" },
                    { label: "Blog", to: "/blogs" },
                    { label: "Case Study", to: "/case-studies" },
                    { label: "Careers", to: "/careers" },
                    { label: "Contact", to: "/contact" },
                ].map((item, index) => (
                    <li
                        key={index}
                        className={`${item.child ? "hasChild" : "hasNoChild"} ${activeItem === index ? "active" : ""}`}
                    >
                        <NavLink
                            to={item.to}
                            onClick={(e) => item.child ? handleParentClick(index, e) : handleItemClick(index)}
                        >
                            {item.label}
                        </NavLink>

                        {item.child && (
                            <ul className={`dropMenu ${openDropdown === index ? "open" : ""}`}>
                                {item.child.map((sub, i) => (
                                    <li key={i} className="hasNoChild">
                                        <NavLink to={sub.to} onClick={() => handleItemClick(index)}>
                                            {sub.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul> */}

            <ul className="header_ul">
                <li className="hasNoChild"><NavLink to="/">Home</NavLink></li>
                <li className="hasChild">
                    <NavLink to="/about">About</NavLink>
                    <ul className="dropMenu">
                        <li className="hasNoChild"><NavLink to="/about">About Us</NavLink></li>
                        <li className="hasNoChild"><NavLink to="/team">Team</NavLink></li>
                        <li className="hasNoChild"><NavLink to="/events">Events</NavLink></li>
                    </ul>
                </li>
                <li className="hasNoChild"><NavLink to="/portfolio">Portfolio</NavLink></li>
                <li className="hasNoChild"><NavLink to="/blogs">Blog</NavLink></li>
                <li className="hasNoChild"><NavLink to="/case-studies">Case Study</NavLink></li>
                <li className="hasNoChild"><NavLink to="/careers">Careers</NavLink></li>
                <li className="hasNoChild"><NavLink to="/contact">Contact</NavLink></li>
            </ul>
        </nav>
        <div className="topSocial pull-right topSocial_right">
            <ul>
                <li><NavLink className="facebook" to={import.meta.env.VITE_FACEBOOK_LINK} aria-label="Facebook link" target="_blank"><i className="fa fa-facebook"></i></NavLink></li>
                <li><NavLink className="instagram" to={import.meta.env.VITE_INSTAGRAM_LINK} aria-label="Instagram link" target="_blank"><i className="fa fa-instagram"></i></NavLink></li>
                <li><NavLink className="linkedin" to={import.meta.env.VITE_LINKEDIN_LINK} aria-label="Linkedin link" target="_blank"><i className="fa fa-linkedin"></i></NavLink></li>
            </ul>
        </div>
        <div className="clearfix"></div>
    </header>
  )
}