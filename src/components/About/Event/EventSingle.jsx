import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useParams } from 'react-router-dom'
import Breadcrumb from '../../Breadcrumb'
import { getComEvent, getSingleEvent, updateEventViews } from '../../../api/databaseApi/eventApi';
import ComEveForm from './Form/ComEveForm';
import RepEveForm from './Form/RepEveForm';
import FadeInUp from '../../animations/FadeInUp';
import EventCarousel from './EventCarousel';
import Loader2 from '../../Loader/Loader2';
import CommentEveList from './CommentEveList';

export default function EventSingle() {

    const location = useLocation();

    // For Scrolling directly to Comment Form
    const comment = useRef(null);
    const reply = useRef(null);
    const scrollToSection = (ref)=>{
        const element = ref.current;
        if (element) {
            const yOffset = window.innerWidth < 991 ? -330 : -90;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    const params = useParams();
    const [event, setEvent] = useState([]);
    const [eventLoading, setEventLoading] = useState(true);
    const [isReplying, setIsReplying] = useState(false);
    const [commentId, setCommentId] = useState(null);
    const [comments, setComments] = useState([]);
    const [replyTo, setReplyTo] = useState("");
    // const carouselRef = useRef(null);
    const [viewUpdated, setViewUpdated] = useState(false);

    //Getting the Event Details
    const fetchEvent = async()=>{
        try {
            const res = await getSingleEvent(params.id.replaceAll("-", " "));
            setEvent(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setEventLoading(false);
        }
    };

    //Getting the Comments
    const fetchComments = async()=>{
        try {
            const res = await getComEvent(event._id);
            setComments(res.data);
        } catch (error) {
            console.error("Error while fetching Event data: ", error);
        }
    }

    useEffect(() => {
        if (event?._id) {
            fetchComments();
        }
    }, [event?._id]);

    useEffect(() => {
        fetchEvent();
        if (location.state?.scrollTo === "comments") {
            setTimeout(() => {
                const element = comment.current;
                if (element) {
                    const yOffset = window.innerWidth < 991 ? -330 : -90;
                    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                    window.scrollTo({ top: y, behavior: "smooth" });
                }
            }, 500);
        }
    }, [params.id]);

    const updateViews = async()=>{
        try {
            await updateEventViews(params.id.replaceAll("-", " "));
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        if (event?._id && !viewUpdated) {
            setTimeout(()=>{
                updateViews();
                setViewUpdated(true);
            }, 1000);
        }
    }, [event?._id, viewUpdated]);

    const handleReply = (comment_id, commenterName)=>{
        setIsReplying(true);
        setCommentId(comment_id);
        setReplyTo(commenterName);
        scrollToSection(reply);
    }

    const handleSecondReply = (comment_id, replierName)=>{
        setIsReplying(true);
        setCommentId(comment_id);
        setReplyTo(replierName);
        scrollToSection(reply);
    }

  return (
    <>
        <Breadcrumb title="Event Details" subWithNav="events" sub2="Event Details"/>
        {eventLoading ?
            <Loader2/>
          :
            <>
                {/* <Breadcrumb title={event.title} subWithNav="events" sub2={event.title}/> */}
                <section className="blogSidebarArea commonSection postPage">
                    {event && event.multipleImages.length > 0 ? 
                        <div className="eventSwiper">
                        {/* <div className="caroselArea mt-0" style={{marginBottom: "115px"}}> */}
                            <FadeInUp>
                                {event && <EventCarousel event={event} eventLoading={eventLoading}/>}
                            </FadeInUp>
                        </div>
                      : null}
                    <div className="container">
                        <div className="row">
                            {/* <FadeInUp>
                                {event.multipleImages && event.multipleImages.length !== 0 ?
                                    <div id="eventCarousel" className="carousel slide" data-ride="carousel">
                                        <ol className="carousel-indicators">
                                            {event.multipleImages.map((curImg, index)=>{
                                                return (
                                                    <li data-target="#eventCarousel" data-slide-to={index} className={index === 0 ? "active" : ""} key={index}></li>
                                                )
                                            })}
                                        </ol>
                                        <div className="carousel-inner" role="listbox">
                                            {event.multipleImages.map((curImg, index)=>{
                                                return (
                                                    <div className={`item eveCarousel ${index === 0 ? "active" : ""}`} key={index}>
                                                        <img src={`${import.meta.env.VITE_API_KEY}/api/events/image/${event._id}/${index}`} alt={curImg.filename || `Event image ${index+1}`}/>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    </div>
                                : null
                                }
                            </FadeInUp> */}
                            <div className="blogSidbarPost">
                                <div className="eventSinglePost">
                                    <FadeInUp>
                                        <h2><a>{event.title}</a></h2>
                                    </FadeInUp>
                                    <FadeInUp delay={0.35}>
                                        <ul className="blogCategory">
                                            <li><i className="icon-calendar3"></i><a>{event.createdOn}</a></li>
                                            <li>{comments.length !== 0 && <><i className="icon-bubble"></i> <NavLink onClick={()=>scrollToSection(comment)}>{comments.length} comment{comments.length === 1 ? "" : "s"}</NavLink></>}</li>
                                            {/* <li><i className="icon-bubble"></i> <NavLink  onClick={()=>scrollToSection(comment)}>3 comments</NavLink></li> */}
                                        </ul>
                                    </FadeInUp>
                                    <FadeInUp delay={0.4}>
                                        <div className="blogPostContent">
                                            {event.description[0] === "<" ? <div className="mt-5" dangerouslySetInnerHTML={{ __html: event.description }} /> : <p>{event.description}</p>}
                                            {/* <p>{event.description}</p> */}
                                            {event.video && event.video !== null &&
                                                <div className="d-flex justify-content-center align-items-center">
                                                    <video controls className="mt-5">
                                                        {event.video?.url ?
                                                            <source src={event.video.url} type="video/mp4"/>
                                                            :
                                                            <source src={`${import.meta.env.VITE_API_KEY}/${event.video.path}`} type="video/mp4"/>
                                                        }
                                                        Your browser does not support the video.
                                                    </video>
                                                </div>
                                            }
                                        </div>
                                    </FadeInUp>
                                </div>
                            </div>
                            <div className="col-lg-8 col-sm-12 col-xs-12">
                                <FadeInUp>
                                    <div className="commentsSection" ref={comment}>
                                        <h1>Comments</h1>
                                        { comments && comments.length !== 0 ?
                                            <CommentEveList comments={comments} handleReply={handleReply} handleSecondReply={handleSecondReply}/>
                                            // <ol>
                                            //     { comments && comments.map((curComment, index)=>{
                                            //         const name = getInitials(curComment.commenterName);
                                            //         const uniqueKey = `${curComment.commenterName}${curComment.commentEmail}`;
                                            //         const bgColor = generateColorFromString(uniqueKey);
                                            //         const textColor = generateTextColorFromString(uniqueKey);
                                            //         return(
                                            //             <li key={index}>
                                            //                 <div className="commentWrap">
                                            //                     <div className="commenterImg" style={{backgroundColor: bgColor, color: textColor}}>
                                            //                         <div className="d-flex justify-content-center align-items-center">{name}</div>
                                            //                     </div>
                                            //                     <div className="fullComment">
                                            //                         <div className="commentMeta">
                                            //                             <p className="pull-left">{curComment.commenterName}, {curComment.createdOn}</p>
                                            //                             <NavLink className="pull-right" onClick={()=>handleReply(curComment._id, curComment.commenterName)}>reply</NavLink>
                                            //                             <div className="clearfix"></div>
                                            //                         </div>
                                            //                         <p>{curComment.commentText}</p>
                                            //                     </div>
                                            //                     <div className="clearfix"></div>
                                            //                 </div>
                                            //                 {curComment.replies.length !== 0 ?
                                            //                     <ul>
                                            //                         {curComment.replies.map((curReply, index)=>{
                                            //                             const name = getInitials(curReply.replyBy);
                                            //                             const uniqueKey = `${curReply.replyBy}${curReply.replierEmail}`;
                                            //                             const bgColor = generateColorFromString(uniqueKey);
                                            //                             const textColor = generateTextColorFromString(uniqueKey);
                                            //                             return (
                                            //                                 <li key={index}>
                                            //                                     {/* <div className="commentWrap"> */}
                                            //                                     <div className="replyWrap">
                                            //                                         {/* <div className="replierSection"> */}
                                            //                                             <div className="commenterImg" style={{backgroundColor: bgColor, color: textColor}}>
                                            //                                                 <div className="d-flex justify-content-center align-items-center">{name}</div>
                                            //                                             </div>
                                            //                                             <div className="fullComment">
                                            //                                                 <div className="commentMeta">
                                            //                                                     <p className="pull-left">{curReply.replyBy}, {curReply.createdOn}</p>
                                            //                                                     <NavLink className="pull-right" onClick={()=>handleSecondReply(curComment._id, curReply.replyBy)}>reply</NavLink>
                                            //                                                     <div className="clearfix"></div>
                                            //                                                 </div>
                                            //                                                 <p>{curReply.replyText}</p>
                                            //                                             </div>
                                            //                                             <div className="clearfix"></div>
                                            //                                         {/* </div> */}
                                            //                                     </div>
                                            //                                 </li>
                                            //                             )})
                                            //                         }
                                            //                     </ul>
                                            //                     : null
                                            //                 }
                                            //             </li>
                                            //         )
                                            //     })}
                                            // </ol>
                                        :
                                            <div className="commentWrap">
                                                <div className="fullComment">
                                                    <div className="commentMeta">
                                                        <p className="fs-4 m-2 pull-left">No Comments Yet</p>
                                                    </div>
                                                </div>
                                                <div className="clearfix"></div>
                                            </div>
                                        }
                                    </div>
                                </FadeInUp>
                            </div>
                            <div className="col-lg-8 col-sm-8 col-xs-12">
                                <FadeInUp>
                                    <div className="commentForm">
                                        {isReplying ? 
                                            <RepEveForm eventId={event._id} fetchComments={fetchComments} commentId={commentId} setIsReplying={setIsReplying} replyTo={replyTo} reply={reply}/>
                                        :
                                            <ComEveForm eventId={event._id} fetchComments={fetchComments} reply={reply}/>
                                        }
                                    </div>
                                </FadeInUp>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        }
    </>
  )
}
