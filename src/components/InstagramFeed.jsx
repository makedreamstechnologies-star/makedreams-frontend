import { useEffect, useState } from "react";
import { getInstagramPosts } from "../api/databaseApi/instagramApi";
import { NavLink } from "react-router-dom";

export default function InstagramFeed() {
    const [posts, setPosts] = useState([]);

    const fetchInstaPost = async()=>{
        try {
            const res = await getInstagramPosts();
            setPosts(res.data);
        } catch (error) {
            console.error("Failed to load Instagram posts: ", error);
        }
    }

    useEffect(()=>{
        setPosts([
            {
                id: "1",
                image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
                // image: "/images/bigstock-business-education-and-techno-64155289.jpg",
                // image: "https://via.placeholder.com/400x400.png?text=Post+1",
                caption: "Our new office setup",
                link: "https://instagram.com/p/abc123/",
                media_type: "IMAGE"
            },
            {
                id: "2",
                image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
                // image: "https://via.placeholder.com/400x400.png?text=Post+2",
                caption: "Team outing!",
                link: "https://instagram.com/p/def456/",
                media_type: "IMAGE"
            },
            {
                id: "3",
                image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
                // image: "https://via.placeholder.com/400x400.png?text=Post+3",
                caption: "Behind the scenes",
                link: "https://instagram.com/p/ghi789/",
                // media_type: "VIDEO"
            },
            {
                id: "4",
                image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
                // image: "https://via.placeholder.com/400x400.png?text=Post+3",
                caption: "Behind the sceness",
                link: "https://instagram.com/p/ghi789/"
            },
            // {
            //     id: "5",
            //     image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
            //     // image: "https://via.placeholder.com/400x400.png?text=Post+3",
            //     caption: "Behind the sceness",
            //     link: "https://instagram.com/p/ghi789/"
            // },
            // {
            //     id: "6",
            //     image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
            //     // image: "https://via.placeholder.com/400x400.png?text=Post+3",
            //     caption: "Behind the sceness",
            //     link: "https://instagram.com/p/ghi789/"
            // }
        ]);
    }, [])

    useEffect(()=>{
        fetchInstaPost();
    }, []);

  return (
    <>
        {posts && posts.length !== 0 ?
            <section className="instagramFeed commonSection">
                <div className="container">
                    <div className="singleTesti text-center mb-5">
                        <h2>Follow us on Instagram</h2>
                    </div>
                    <div className="row">
                        {posts.map((curPost) => {
                            return (
                                <>
                                    {/* {curPost.media_type === "IMAGE" &&
                                        <> */}
                                            <div key={curPost.id} className="col-lg-4 col-md-6 mb-5">
                                                <a href={curPost.link} target="_blank" rel="noopener noreferrer">
                                                    <div className="instaCard">
                                                        <img
                                                            src={curPost.image}
                                                            alt={curPost.caption}
                                                            className="img-fluid rounded shadow-sm"
                                                        />
                                                        <p className="caption text-center mt-3">{curPost.caption}</p>
                                                    </div>
                                                </a>
                                            </div>
                                        {/* </>
                                    }
                                    {curPost.media_type === "VIDEO" &&
                                        <>
                                            <div key={curPost.id} className="col-lg-4 col-md-6 mb-4">
                                                <a href={curPost.link} target="_blank" rel="noopener noreferrer">
                                                    <div className="instaCard">
                                                        <video controls className="img-fluid rounded shadow-sm">
                                                            <source src={curPost.media_url} />
                                                        </video>
                                                        <p className="caption mt-2">{curPost.caption}</p>
                                                    </div>
                                                </a>
                                            </div>
                                        </>
                                    } */}
                                </>
                            )
                        })}
                        <div className="col-lg-12 text-center">
                            <NavLink to={import.meta.env.VITE_INSTAGRAM_LINK} className="defaultButton" target="_blank">View More</NavLink>
                        </div>
                    </div>
                </div>
            </section>
          : null
        }
    </>
  );
}



// import { useEffect, useState } from "react";
// import FadeInUp from "./animations/FadeInUp";
// export default function InstagramFeed() {
//     const [posts, setPosts] = useState([]);

//     useEffect(() => {
//         // Simulate API call
//         const timer = setTimeout(() => {
//         setPosts([
//             {
//                 id: "1",
//                 image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
//                 // image: "/images/bigstock-business-education-and-techno-64155289.jpg",
//                 // image: "https://via.placeholder.com/400x400.png?text=Post+1",
//                 caption: "Our new office setup",
//                 link: "https://instagram.com/p/abc123/"
//             },
//             {
//                 id: "2",
//                 image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
//                 // image: "https://via.placeholder.com/400x400.png?text=Post+2",
//                 caption: "Team outing!",
//                 link: "https://instagram.com/p/def456/"
//             },
//             {
//                 id: "3",
//                 image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
//                 // image: "https://via.placeholder.com/400x400.png?text=Post+3",
//                 caption: "Behind the scenes",
//                 link: "https://instagram.com/p/ghi789/"
//             },
//             {
//                 id: "4",
//                 image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
//                 // image: "https://via.placeholder.com/400x400.png?text=Post+3",
//                 caption: "Behind the sceness",
//                 link: "https://instagram.com/p/ghi789/"
//             },
//             // {
//             //     id: "5",
//             //     image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
//             //     // image: "https://via.placeholder.com/400x400.png?text=Post+3",
//             //     caption: "Behind the sceness",
//             //     link: "https://instagram.com/p/ghi789/"
//             // },
//             // {
//             //     id: "6",
//             //     image: "/images/bigstock-Six-Architects-Sitting-Around--61206206.jpg",
//             //     // image: "https://via.placeholder.com/400x400.png?text=Post+3",
//             //     caption: "Behind the sceness",
//             //     link: "https://instagram.com/p/ghi789/"
//             // }
//         ]);
//         }, 1000);

//         return () => clearTimeout(timer);
//     }, []);

//   return (
//     <>
//         {posts && posts.length !== 0 ?
//             <section className="instagramFeed commonSection">
//                 <div className="container">
//                     <FadeInUp>
//                         <div className="singleTesti text-center mb-5">
//                             <h2>Follow us on Instagram</h2>
//                         </div>
//                         <div className="row">
//                         {posts.map((post) => (
//                             <div key={post.id} className="col-lg-4 col-md-6 mb-5">
//                             <a href={post.link} target="_blank" rel="noopener noreferrer">
//                                 <div className="instaCard">
//                                     <img
//                                         src={post.image}
//                                         alt={post.caption}
//                                         className="img-fluid rounded shadow-sm"
//                                     />
//                                     <p className="caption text-center mt-3">{post.caption}</p>
//                                 </div>
//                             </a>
//                             </div>
//                         ))}
//                         </div>
//                     </FadeInUp>
//                     <FadeInUp>
//                         <div className="col-lg-12 text-center">
//                             <a href="#" className="defaultButton">View More Posts</a>
//                         </div>
//                     </FadeInUp>
//                 </div>
//             </section>
//         : null
//         }
//     </>
//   );
// }