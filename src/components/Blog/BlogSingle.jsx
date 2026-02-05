import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NavLink, useLocation, useParams } from 'react-router-dom'
import { getComBlog, getSingleBlog } from '../../api/databaseApi/blogApi';
import Loader2 from '../Loader/Loader2';
import Breadcrumb from '../Breadcrumb';
import ComBlogForm from './Form/ComBlogForm';
import RepBlogForm from './Form/RepBlogForm';
import FadeInUp from '../animations/FadeInUp';
// import { generateColorFromString, generateTextColorFromString, getInitials } from '../../utils/profileLogo';
import CommentBlogList from './CommentBlogList';

export default function BlogSingle() {

    const location = useLocation();

    // For Scrolling directly to Comment Form
    const comment = useRef(null);
    const reply = useRef(null);
    const scrollToSection = (ref)=>{
        // ref.current?.scrollIntoView({ behavior: 'smooth' });
        const element = ref.current;
        if (element) {
            const yOffset = window.innerWidth < 991 ? -330 : -90;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    // const scrollToSection = (ref)=>{
    //     window.scrollTo({
    //     top: ref.current.offsetTop,
    //     behavior: 'smooth'
    //     })
    // };

    const params = useParams();
    const [isReplying, setIsReplying] = useState(false);
    const [commentId, setCommentId] = useState(null);
    const [blogLoading, setBlogLoading] = useState(true);
    const [blog, setBlog] = useState([]);
    const [comments, setComments] = useState([]);
    const [replyTo, setReplyTo] = useState("");

    //Getting the Blog Details
    const fetchBlog = async()=>{
        try {
            const res = await getSingleBlog(params.id.replaceAll("-", " "));
            setBlog(res.data);
            // const resComment = await getComBlog(res.data._id);
            // setComments(resComment.data);
        } catch (error) {
            console.error("Error while fetching Blog data: ", error);
        } finally {
            setBlogLoading(false);
        }
    };

    const fetchComments = async()=>{
        try {
            const resComment = await getComBlog(blog._id);
            setComments(resComment.data);
        } catch (error) {
            console.error("Error while fetching Comments: ", error);
        }
    };

    useEffect(()=>{
        if (blog?._id) {
            fetchComments();
        }
    }, [blog?._id]);

    useEffect(() => {
        fetchBlog();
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

    // const visibleComments = useMemo(() =>comments.slice(0, visibleCommCount), [comments, visibleCommCount]);

    const handleReply = (comment_id, commenterName)=>{
        setIsReplying(true);
        setCommentId(comment_id);
        setReplyTo(commenterName);
        scrollToSection(reply);
    };

    const handleSecondReply = (comment_id, replierName)=>{
        setIsReplying(true);
        setCommentId(comment_id);
        setReplyTo(replierName);
        scrollToSection(reply);
    };

    // const handleReadMoreCom = useCallback(()=>{
    //     setVisibleCommCount(prev => prev + commentCount);
    // }, []);

    // const handleReadMoreReply = useCallback((commentId) => {
    //     setVisibleReplies(prev => ({
    //         ...prev,
    //         [commentId]: (prev[commentId] || 1) + 1
    //     }));
    // }, []);

  return (
    <>
        <Breadcrumb title="Blog Post" subWithNav="blogs" sub2="Blog Post"/>
        { blogLoading ? <Loader2/>
          :
            <section className="blogSidebarArea commonSection postPage">
                <div className="container">
                    <div className="row">
                        <div className="blogSidbarPost">
                            <FadeInUp>
                                <h2>{blog.title}</h2>
                            </FadeInUp>
                            <FadeInUp delay={0.35}>
                                <p className="blogAuthor">by <NavLink to="/team">{blog.full_name}</NavLink></p>
                            </FadeInUp>
                            <FadeInUp delay={0.4}>
                                <ul className="blogCategory">
                                    <li><i className="icon-calendar3"></i><a>{blog.createdOn}</a></li>
                                    <li>{comments.length !== 0 && <><i className="icon-bubble"></i> <NavLink onClick={()=>scrollToSection(comment)}>{comments.length} comment{comments.length === 1 ? "" : "s"}</NavLink></>}</li>
                                </ul>
                            </FadeInUp>
                            <div className="col-lg-8 col-sm-8 col-xs-12">
                                <FadeInUp delay={0.45}>
                                    <div className="blogPostThumb mb-3">
                                        {blog.blog_image &&
                                            <img src={blog.blog_image.url} width="740" height="493" alt={blog.blog_image?.filename || 'Blog image'} />
                                        }
                                    </div>
                                </FadeInUp>
                            </div>
                            <div className="col-lg-12 col-sm-12 col-xs-16">
                                <FadeInUp>
                                    <div className="blogPostContent">
                                        {blog.description[0] === "<" ? <div dangerouslySetInnerHTML={{ __html: blog.description }} /> : <p>{blog.description}</p>}
                                    </div>
                                </FadeInUp>
                            </div>
                        </div>
                        <div className="col-lg-8 col-sm-12 col-xs-12">
                            <FadeInUp>
                                <div className="commentsSection" ref={comment}>
                                    <h1 ref={comment}>Comments</h1>
                                    {/* { visibleComments && visibleComments.length !== 0 ? */}
                                    { comments && comments.length !== 0 ?
                                        <CommentBlogList comments={comments} handleReply={handleReply} handleSecondReply={handleSecondReply}/>
                                        // <ol>
                                        //     { visibleComments && visibleComments.map((curComment, index)=>{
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
                                        //                 {curComment.replies.length !== 0 && (() => {
                                        //                     const visibleReplyCount = visibleReplies[curComment._id] || 1;
                                        //                     return (
                                        //                         <>
                                        //                             <ul>
                                        //                                 {curComment.replies.slice(0, visibleReplyCount).map((curReply, index)=>{
                                        //                                     const name = getInitials(curReply.replyBy);
                                        //                                     const uniqueKey = `${curReply.replyBy}${curReply.replierEmail}`;
                                        //                                     const bgColor = generateColorFromString(uniqueKey);
                                        //                                     const textColor = generateTextColorFromString(uniqueKey);
                                        //                                     return (
                                        //                                         <li key={index}>
                                        //                                             <div className="replyWrap">
                                        //                                                 <div className="commenterImg" style={{backgroundColor: bgColor, color: textColor}}>
                                        //                                                     <div className="d-flex justify-content-center align-items-center">{name}</div>
                                        //                                                 </div>
                                        //                                                 <div className="fullComment">
                                        //                                                     <div className="commentMeta">
                                        //                                                         <p className="pull-left">{curReply.replyBy}, {curReply.createdOn}</p>
                                        //                                                         <NavLink className="pull-right" onClick={()=>handleSecondReply(curComment._id, curReply.replyBy)}>reply</NavLink>
                                        //                                                         <div className="clearfix"></div>
                                        //                                                     </div>
                                        //                                                     <p>{curReply.replyText}</p>
                                        //                                                 </div>
                                        //                                                 <div className="clearfix"></div>
                                        //                                             </div>
                                        //                                         </li>
                                        //                                     )})
                                        //                                 }
                                        //                                 {curComment.replies.length > visibleReplyCount &&
                                        //                                     <div className="d-flex justify-content-end">
                                        //                                         <p onClick={() => handleReadMoreReply(curComment._id)} className="view-more mb-4">See Replies</p>
                                        //                                     </div>
                                        //                                 }
                                        //                             </ul>
                                        //                         </>
                                        //                     );
                                        //                 })()}
                                        //             </li>
                                        //         )
                                        //     })}
                                        //     {visibleComments.length < comments.length ?
                                        //         <div className="d-flex justify-content-end">
                                        //             <p onClick={handleReadMoreCom} className="view-more mt-4 mb-2">See More</p>
                                        //         </div>
                                        //         :
                                        //         null
                                        //     }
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
                                        <RepBlogForm blogId={blog._id} commentId={commentId} fetchComments={fetchComments} setIsReplying={setIsReplying} replyTo={replyTo} reply={reply}/>
                                        :
                                        <ComBlogForm blogId={blog._id} fetchComments={fetchComments} reply={reply}/>
                                    }
                                </div>
                            </FadeInUp>
                        </div>
                    </div>
                </div>
            </section>
        }
    </>
  )
}