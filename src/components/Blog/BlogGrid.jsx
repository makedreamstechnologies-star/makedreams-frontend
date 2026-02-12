import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { getBlog } from '../../api/databaseApi/blogApi';
import Loader2 from '../Loader/Loader2';
import Breadcrumb from '../Breadcrumb';
import ZoomIn from '../animations/ZoomIn';
import FadeInUp from '../animations/FadeInUp';
import { useCallback } from 'react';

export default function BlogGrid() {

    const blogCount = 4;
    const [allBlogs, setAllBlogs] = useState([]);
    const [visibleCount, setVisibleCount] = useState(blogCount);
    const [blogLoading, setBlogLoading] = useState(true);
    const navigate = useNavigate();

    //Getting the Blog Details
    const fetchBlog = useCallback(async()=>{
        try {
            const res = await getBlog();
            setAllBlogs(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setBlogLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBlog();
    }, []);

    const visibleBlog = allBlogs.slice(0, visibleCount);

    const handleLoadMore = ()=>{
        setVisibleCount(prev => prev + blogCount);
    }

  return (
    <>
        <Breadcrumb title="blogs" sub2="blogs"/>
        { blogLoading ? <Loader2/>
          :
            <section className="blogGridArea commonSection">
                <div className="container">
                    <div className={`row ${visibleBlog.length === 1 ? "justify-content-center" : ""}`}>
                        {visibleBlog && visibleBlog.length !==0 ?
                            <>
                                { visibleBlog && visibleBlog.map(({_id, title, full_name, summary, createdDate, createdMonth, blog_image, commentsCount}, index)=>{
                                    return(
                                        <div className="col-lg-6 col-sm-6 col-xs-12 text-center" key={index}>
                                            <ZoomIn>
                                                <div className="blogCotent">
                                                    <NavLink to={`/blogs/${title.replaceAll(" ", "-")}`}>
                                                        <div className="postThumb">
                                                            {blog_image?.url ?
                                                                <img src={blog_image.url} width="555" height="370" alt={blog_image?.filename || "Blog image"}/>
                                                                :
                                                                <img src={`${import.meta.env.VITE_API_KEY}/${blog_image.path}`} width="555" height="370" alt={blog_image?.filename || "Blog image"}/>
                                                            }
                                                            <div className="postDate">
                                                                <h1>{createdDate}</h1>
                                                                <p>{createdMonth}</p>
                                                                {/* <NavLink to={`/blogs/${title.replaceAll(" ", "-")}`} state={{scrollTo: "comments"}}>{comments.length !== 0 ? `${comments.length} comment${comments.length > 1 ? "s" : ""}` : "No Comments"}</NavLink> */}
                                                                <span
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        e.stopPropagation();
                                                                        navigate(`/blogs/${title.replaceAll(" ", "-")}`, { state: { scrollTo: "comments" } });
                                                                    }}
                                                                >
                                                                    {commentsCount !== 0 ? `${commentsCount} comment${commentsCount > 1 ? "s" : ""}` : "No Comments"}
                                                                </span>
                                                                {/* <NavLink to={`/blogs/${title.replaceAll(" ", "-")}`} state={{scrollTo: "comments"}}>{commentsCount !== 0 ? `${commentsCount} comment${commentsCount > 1 ? "s" : ""}` : "No Comments"}</NavLink> */}
                                                            </div>
                                                        </div>
                                                    </NavLink>
                                                    <div className="postContent two">
                                                        <h3><NavLink to={`/blogs/${title.replaceAll(" ", "-")}`}>{title}</NavLink></h3>
                                                        {summary.length > 180 ? <p className="mb-5">{summary.substring(0, 181)}...</p> : <p className="mb-5">{summary}</p>}
                                                        <div className="postMeta">
                                                            <div className="metaLeft pull-left">
                                                                <i className="icon-user3"></i>
                                                                <span>by</span>
                                                                <NavLink to="/team">{full_name}</NavLink>
                                                            </div>
                                                            <div className="clearfix"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </ZoomIn>
                                        </div>
                                    )
                                })}
                                <div className="clearfix"></div>
                                {visibleBlog.length < allBlogs.length &&
                                    <div className="col-lg-12 text-center">
                                        <button className="defaultButton" onClick={handleLoadMore}>Load More</button>
                                    </div>
                                }
                            </>
                          :
                            <FadeInUp>
                                <div className="singleTesti text-center">
                                    <h2>Coming <span>Soon</span></h2>
                                </div>
                            </FadeInUp>
                        }
                    </div>
                </div>
            </section>
        }
    </>
  )
}