import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import FadeInUp from './animations/FadeInUp';

export default function Breadcrumb({ title, subWithNav="", subWithoutNav="", sub2 }) {

    const[titles, setTitles] = useState("");
    useEffect(() => {
        const splitTitle = title.trim().split(/\s+/);
        setTitles(splitTitle);
    }, [title]);

    const joinSubWithNav =  subWithNav ? subWithNav.trim().toLowerCase().replace(/\s+/g, "-") : "";
    // const joinSubWithNav =  subWithNav ? subWithNav.split(" ").map((word, index) => index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)).join("") : "";
    const lowerSubWithNav = subWithNav?.toLowerCase() || "";
    const showSubWithNav = subWithNav.length > 0;
    const showSubWithoutNav = subWithoutNav.length > 0;

  return (
    <section className="breadCrumArea">
        <div className="container">
            <div className="row">
                <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                    <FadeInUp delay={0.5}>
                        <h1>{title}</h1>
                    </FadeInUp>
                    <FadeInUp delay={0.55}>
                        <ul className="breadLink">
                            <li><NavLink to="/">Home</NavLink><span>|</span></li>
                            {showSubWithNav && <li><NavLink to={`/${joinSubWithNav}`}>{lowerSubWithNav}</NavLink><span>|</span></li>}
                            {showSubWithoutNav && <li>{subWithoutNav}<span>|</span></li>}
                            <li>{sub2}</li>
                        </ul>
                    </FadeInUp>
                </div>
            </div>
        </div>
    </section>
  )
}