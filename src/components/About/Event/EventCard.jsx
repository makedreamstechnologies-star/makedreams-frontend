import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom';

export default function EventCard({ curEve, animate }) {
    const Wrapper = animate ? motion.div : "div";
    const wrapperProps = animate ?
        {
            layout: true,
            initial: { opacity: 0, scale: 0.9, y: 15 },
            animate: { opacity: 1, scale: 1, y: 0 },
            exit: { opacity: 0, scale: 0.9, y: -15 },
            transition: { duration: 0.4 },
        }
      :
        {}

    const truncateText = (html, limit) => {
        const text = html.replace(/<[^>]+>/g, "");
        return text.length > limit ? text.substring(0, limit) + "..." : text;
    };

  return (
    <Wrapper {...wrapperProps} className={`singleEvents ${curEve.category.key}`}>
        <div className="eventThumb">
            <NavLink to={`/events/${curEve.title.replaceAll(" ", "-")}`}>
                {curEve.singleImage?.url ?
                    <img src={curEve.singleImage?.url} alt="Event's Image"/>
                    :
                    <img src={`${import.meta.env.VITE_API_KEY}/${curEve.singleImage.path}`} alt="Event's Image"/>
                }
                {/* <img
                    src={curEve.singleImage?.url}
                    alt="Event's Image"
                    loading="lazy"
                /> */}
            </NavLink>
        </div>
        <div className="eventDet">
            <h4>
                <NavLink to={`/events/${curEve.title.replaceAll(" ", "-")}`}>
                    {curEve.title}
                </NavLink>
            </h4>
            {curEve.description.length > 200 ?
                curEve.description[0] === "<" ? <p>{truncateText(curEve.description, 200)}</p> : <p>{curEve.description.substring(0, 200)}...</p>
                :
                curEve.description[0] === "<" ? <div dangerouslySetInnerHTML={{ __html: curEve.description }} /> : <p>{curEve.description}</p>
            }
            <div className="evMeta">
                <p className="dat">
                    <i className="icon-calendar3"></i>
                    {curEve.createdOn}
                </p>
            </div>
        </div>
    </Wrapper>
  )
}