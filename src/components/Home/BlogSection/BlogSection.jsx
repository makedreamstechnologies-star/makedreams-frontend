import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { getBlog } from '../../../api/databaseApi/blogApi';
import FadeInUp from '../../animations/FadeInUp';

export default function BlogSection() {

    const [activeBlogs, setActiveBlogs] = useState([]);
    const [blog, setBlog] = useState([]);

    //Getting the Blog Details
    const fetchBlog = async()=>{
        try {
            const res = await getBlog();
            const filteredData = res.data.filter(blog => blog.status === 1)
            setActiveBlogs(res.data);
            const firstThree = Array.isArray(res.data) ? res.data.slice(0, 3) : [];
            const lastThree = Array.isArray(res.data) ? res.data.slice(-3) : [];
            setBlog(lastThree);
            // const reversedBlog = [...blog].reverse();
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchBlog();
    }, []);

  return (
    (blog && blog.length !==0 ?
        <section className="blogArea commonSection">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                        <FadeInUp>
                            <h2 className="commonTittle">Recent<span>Post{blog.length > 1 ? "s" : ""}</span></h2>
                        </FadeInUp>
                        <FadeInUp delay={0.35}>
                            <p className="subTittle">Sed diam nonumy eirmod tempor invidunt</p>
                        </FadeInUp>
                    </div>
                </div>
                <div className="row">
                    {blog.map((curBlog, index)=>{
                        if (index === 0) {
                            return(
                                <div className={`${blog.length === 1 ? "d-flex justify-content-center" : "col-lg-6 col-sm-6 col-xs-12"} text-center`} key={index}>
                                    <FadeInUp delay={0.4}>
                                        <div className="blogCotent2">
                                            <div className="postThumb first">
                                                {curBlog.blog_image === undefined ? <img src="/images/home1/blog1.jpg" width="555" height="560" alt=""/> : <img src={curBlog.blog_image.url} width="555" height="560" alt={curBlog.blog_image?.filename || 'Blog image'} />}
                                                {/* {curBlog.blog_image === undefined ? <img src="/images/home1/blog1.jpg" width="555" height="560" alt=""/> : <img src={`${import.meta.env.VITE_API_KEY}/api/blog/image/${curBlog._id}`} width="555" height="560" alt={curBlog.blog_image?.filename || 'Blog image'} />} */}
                                                <div className="postDate">
                                                    <h1>{curBlog.createdDate}</h1>
                                                    <p>{curBlog.createdMonth}</p>
                                                    <NavLink to={`/blogs/${curBlog.title.replaceAll(" ", "-")}`} state={{scrollTo: "comments"}}>{curBlog.commentsCount !== 0 ? `${curBlog.commentsCount} comment${curBlog.commentsCount > 1 ? "s" : ""}` : "No Comments Yet"}</NavLink>
                                                </div>
                                            </div>
                                            <div className="postContent">
                                                <h3><NavLink to={`/blogs/${curBlog.title.replaceAll(" ", "-")}`}>{curBlog.title}</NavLink></h3>
                                                {curBlog.summary.length > 180 ? <p>{curBlog.summary.substring(0, 181)}...</p> : <p>{curBlog.summary}</p>}
                                            </div>
                                        </div>
                                    </FadeInUp>
                                </div>
                            )
                        }
                    })}
                    <div className="col-lg-6 col-sm-6 col-xs-12 text-center">
                        {/* .slice().reverse() */}
                        {blog.map((curBlog, index)=>{
                            if (index !== 0) {
                                return(
                                    <React.Fragment key={index}>
                                        <FadeInUp delay={0.4}>
                                            <div className={`blogCotent2 ${index === 2 ? "last" : ""}`}>
                                                <div className={`postThumb ${blog.length === 2 ? "first" : "right customRightBlog"}`}>
                                                        {curBlog.blog_image === undefined ? <img src="/images/home1/blog2.jpg" width="555" height="175" alt=""/> : <img src={curBlog.blog_image.url} width="555" height="175" alt={curBlog.blog_image?.filename || 'Blog image'} />}
                                                        {/* {curBlog.blog_image === undefined ? <img src="/images/home1/blog2.jpg" width="555" height="175" alt=""/> : <img src={`${import.meta.env.VITE_API_KEY}/api/blog/image/${curBlog._id}`} width="555" height="175" alt={curBlog.blog_image?.filename || 'Blog image'} />} */}
                                                    <div className="postDate">
                                                        <h1>{curBlog.createdDate}</h1>
                                                        <p>{curBlog.createdMonth}</p>
                                                        <NavLink to={`/blogs/${curBlog.title.replaceAll(" ", "-")}`} state={{scrollTo: "comments"}}>{curBlog.commentsCount !== 0 ? `${curBlog.commentsCount} comment${curBlog.commentsCount > 1 ? "s" : ""}` : "No Comments Yet"}</NavLink>
                                                    </div>
                                                </div>
                                                <div className="postContent">
                                                    <h3><NavLink to={`/blogs/${curBlog.title.replaceAll(" ", "-")}`}>{curBlog.title}</NavLink></h3>
                                                    {curBlog.summary.length > 180 ? <p>{curBlog.summary.substring(0, 181)}...</p> : <p>{curBlog.summary}</p>}
                                                </div>
                                            </div>
                                        </FadeInUp>
                                    </React.Fragment>
                                )
                            }
                        })}
                    </div>
                    {activeBlogs.length > 3 &&
                        <FadeInUp>
                            <div className="col-lg-12 text-center">
                                <NavLink to="/blogs" className="defaultButton">View More</NavLink>
                            </div>
                        </FadeInUp>
                    }
                </div>
            </div>
        </section>
      : null
    )
  )
}
