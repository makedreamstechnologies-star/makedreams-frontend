import { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { getAdminUser, postAdminLogout } from '../../api/databaseApi/adminUserInfoApi';
import { generateColorFromString, generateTextColorFromString, getInitials } from '../../utils/profileLogo';

export default function AdminHeader() {

    const [user, setUser] = useState(null);
    const [name, setName] = useState("");
    const [bgColor, setBgColor] = useState("");
    const [textColor, setTextColor] = useState("");
    const [profile, setProfile] = useState(false);
    const navigate = useNavigate();
    const [firstLoad, setFirstLoad] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const [lastScroll, setLastScroll] = useState(0);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 991);
    // const isMobile = window.innerWidth <= 991;
    
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 991);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const fetchAdminUser = async()=>{
        try {
            const res = await getAdminUser();
            setUser(res.data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(()=>{
        fetchAdminUser();
    }, []);

    const handleLogout = async()=>{
        try {
            await postAdminLogout();
            navigate("/admin/login");
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(()=>{
        if (user) {
            setName(getInitials(user.fname));
            const uniqueKey = `${user.fname}${user.email}`;
            setBgColor(generateColorFromString(uniqueKey));
            setTextColor(generateTextColorFromString(uniqueKey));
        }
    }, [user]);

    const handleProfileInfo = ()=>{
        setFirstLoad(false);
        setProfile(prev => !prev);
    }

    const dropdownRef = useRef(null);
    const userImgRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
        if (
            dropdownRef.current &&
            !dropdownRef.current.contains(event.target) &&
            !userImgRef.current.contains(event.target)
        ) {
            setProfile(false);
        }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // const handleOnScroll = (e)=>{
    //     const scrollTop = e.currentTarget.scrollTop;
    //     console.log(scrollTop);
    // }

    useEffect(() => {
        const onScroll = () => {
            const current = window.scrollY;
            const threshold = isMobile ? 441.8 : 80;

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
    //         isMobile ? setScrolled(window.scrollY > 441.8) : setScrolled(window.scrollY > 80)
    //         // setScrolled(window.scrollY > 500)
    //     }
    //     window.addEventListener("scroll", onScroll);
    //     return ()=> window.removeEventListener("scroll", onScroll);
    // }, []);

    // useEffect(()=>{
    //     $(".menuButton").off('click');
    //     $("ul li.hasChild > a").off('click');

    //     $("ul li").on('click', function () {
    //         $('ul li').removeClass('active');
    //         $(this).addClass('active');
    //     });

    //     $(".menuButton").on('click', function () {
    //         $(".mainMenu > ul").slideToggle('slow');
    //         $(this).toggleClass('active');
    //     });
    //     if ($(window).width() <= 991)
    //     {
    //         $("ul li.hasChild > a").on('click', function (e) {
    //             e.preventDefault();
    //             $(this).next('.dropSub').slideToggle('slow');
    //             $(this).next('.dropMenu').slideToggle('slow');
    //         });
    //         $("ul li.hasNoChild").on('click', function () {
    //             // Close mobile menu
    //             $('.mainMenu > ul').slideUp('slow');
    //             $('.innerMenu > ul').slideUp('slow');
    //             $('.menuButton').removeClass('active');
    //             $('ul li.hasChild > a').next('.dropSub, .dropMenu').slideUp('slow');
    //         });
    //     }
    //     $(".menuButton").on('click', function () {
    //         $(".innerMenu > ul").slideToggle('slow');
    //         $(this).toggleClass('active');
    //     });
    // },[]);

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
            // $("ul li.hasChild").on("click", function (e) {
            //     e.preventDefault();
            //     $(this).children(".dropSub, .dropMenu").slideToggle("slow");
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
            document.body.classList.add("hasAdminFixedHeader");
            // setProfile(false);
        } else {
            document.body.classList.remove("hasAdminFixedHeader");
        }
    }, [scrolled]);

  return (
    <>
        <header className={`headerArea ${scrolled ? "headerFix animated fadeInUp1" : ""}`}>
            <div className="container">
            <div className="logo pull-left logo_left">
                <div className="logoImg">
                    <NavLink to="/admin">
                        <img src="/images/MAKEDREAMS-logotype.webp" width="180.78" height="40" alt="Makedreams Logo"/>
                    </NavLink>
                </div>
            </div>
            <nav className="mainMenu pull-left">
                <div className="menuButton hidden-lg hidden-md">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <ul className="header_ul">
                    <li className="hasChild"><NavLink to="/admin" end>About</NavLink>
                        <ul className="dropMenu">
                            <li className="hasNoChild"><NavLink to="/admin" end>Team</NavLink></li>
                            <li className="hasNoChild"><NavLink to="/admin/events">Events</NavLink></li>
                            <li className="hasNoChild"><NavLink to="/admin/funFacts">Fun Facts</NavLink></li>
                            {/* <li className="hasNoChild"><NavLink to="/admin/testimonials">Testimonials</NavLink></li> */}
                        </ul>
                    </li>
                    <li className="hasChild"><NavLink to="/admin/portfolio">Portfolio</NavLink>
                        <ul className="dropMenu">
                            <li className="hasNoChild"><NavLink to="/admin/portfolio">Projects</NavLink></li>
                            <li className="hasNoChild"><NavLink to="/admin/case-studies">Case Studies</NavLink></li>
                        </ul>
                    </li>
                    <li className="hasNoChild"><NavLink to="/admin/blogs">Blogs</NavLink></li>
                    <li className="hasNoChild"><NavLink to="/admin/testimonials">Testimonials</NavLink></li>
                    <li className="hasNoChild"><NavLink to="/admin/careers">Careers</NavLink></li>
                    <li className="hasNoChild"><NavLink to="/admin/messages">Messages</NavLink></li>
                </ul>
            </nav>
            <div className={`pull-right pt-0 ${isMobile ? "topSocial topSocial_right" : "pe-0"}`}>
                <ul>
                    {user &&
                        <li>
                            <div className="userImg" onClick={handleProfileInfo} style={{backgroundColor: bgColor, color: textColor, cursor: "pointer"}} ref={userImgRef}>
                                <div className="d-flex justify-content-center align-items-center">{name}</div>
                            </div>
                        </li>
                    }
                </ul>
            </div>
            <div className="clearfix"></div>
            </div>
        </header>
        {user &&
            <div className={`customDropDown border ${profile ? "animated fadeInDown1" : `${firstLoad ? "d-none" : "animated fadeOutDown1"}`} ${scrolled ? `${!isMobile ? "customDropDownFix fadeInUp1" : ""}` : ""}`} ref={dropdownRef}>
            {/* <div className={`customDropDown border ${profile ? "animated fadeInDown1" : `${firstLoad ? "d-none" : "animated fadeOutDown1"}`} ${scrolled ? `${window.innerWidth > 991 ? "customDropDownFix fadeInUp1" : ""}` : ""}`} ref={dropdownRef} onScroll={handleOnScroll}> */}
                <div className="h-100 d-flex flex-column justify-content-center align-items-center">
                    <div className="userImg mb-3" style={{backgroundColor: bgColor, color: textColor}}>
                        <div className="d-flex justify-content-center align-items-center">{name}</div>
                    </div>
                    <p>{user.fname} {user.lname}</p>
                    <p>{user.email}</p>
                    <button onClick={handleLogout} className="btn text-danger">Logout</button>
                </div>
            </div>
        }
    </>
  )
}