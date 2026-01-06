import { NavLink } from 'react-router-dom'

export default function ErrorPageHeader() {
  return (
    <header className="headerArea">
        <div className="logo pull-left logo_left">
            <div className="logoImg">
                <NavLink to="/"><img src="/images/MAKEDREAMS-logotype.webp" alt=""/></NavLink>
            </div>
        </div>
        {/* <nav className="mainMenu pull-left">
            <div className="menuButton hidden-lg hidden-md">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <ul className="header_ul">
                <li className="hasNoChild"><NavLink to="/">Home</NavLink></li>
                <li className="hasChild"><NavLink to="/portfolio">Portfolio</NavLink>
                    <ul className="dropMenu">
                        <li className="hasNoChild"><NavLink to="/portfolio">Folio 1</NavLink></li>
                        <li className="hasNoChild"><NavLink to="/portfolio2">Folio 2</NavLink></li>
                        <li className="hasNoChild"><NavLink to="/portfolio3">Folio 3</NavLink></li>
                    </ul>
                </li>
                <li className="hasNoChild"><NavLink to="/blogs">Blog</NavLink></li>
                <li className="hasNoChild"><NavLink to="/case-studies">Case Study</NavLink></li>
                <li className="hasNoChild"><NavLink to="/careers">Careers</NavLink></li>
                <li className="hasChild"><NavLink to="/about">About</NavLink>
                    <ul className="dropMenu">
                        <li className="hasNoChild"><NavLink to="/about">About Us</NavLink></li>
                        <li className="hasNoChild"><NavLink to="/team">Team</NavLink></li>
                        <li className="hasNoChild"><NavLink to="/events">Events</NavLink>
                        </li>
                    </ul>
                </li>
                <li className="hasNoChild"><NavLink to="/contact">Contact</NavLink></li>
            </ul>
        </nav> */}
        <div className="topSocial pull-right topSocial_right">
            <ul>
                <li><NavLink className="facebook" to="https://www.facebook.com/makedreamsindia" target="_blank"><i className="fa fa-facebook"></i></NavLink></li>
                <li><NavLink className="instagram" to="#" target="_blank"><i className="fa fa-instagram"></i></NavLink></li>
                <li><NavLink className="linkedin" to="https://www.linkedin.com/company/makedreams-technologies" target="_blank"><i className="fa fa-linkedin"></i></NavLink></li>
            </ul>
        </div>
        <div className="clearfix"></div>
    </header>
  )
}