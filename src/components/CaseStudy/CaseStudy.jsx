import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { getCS } from '../../api/databaseApi/caseStudyApi';
import Loader2 from '../Loader/Loader2';
import Breadcrumb from '../Breadcrumb'
import ZoomIn from '../animations/ZoomIn';
import FadeInUp from '../animations/FadeInUp';

export default function CaseStudy() {

    const [cs, setCS] = useState([]);
    const [allCS, setAllCS] = useState([]);
    const [csLoading, setCSLoading] = useState(true);
    const [load, setLoad] = useState(false);

    const fetchCS = async()=>{
        try {
            const res = await getCS();
            setAllCS(res.data);
            setCS(res.data.slice(0, 6));
            // setCS(res.data.slice(0, 6).reverse());
        } catch (error) {
            console.error(error);
        } finally {
            setCSLoading(false);
        }
    }

    useEffect(()=>{
        fetchCS();
    }, [])

    // Load more data
    const loadMoreData = (load)=>{
        if (load) {
            setCS(prev => [...prev, ...allCS.slice(6)]);
        } else {
            setCS(allCS.slice(0, 6));
        }
    };

    useEffect(()=>{
        loadMoreData(load);
    }, [load]);

    const handleLoadMore =()=>{
        setLoad(prev => !prev);
    }

  return (
    <>
        <Breadcrumb title="Case Studies" sub2="Case Study"/>
        { csLoading ? <Loader2/>
          :
            <section className="blogGridArea commonSection">
                <div className="container">
                    <div className="row">
                        {cs && cs.length !==0 ?
                            <>
                                { cs && cs.map((curCS, index)=>{
                                    return(
                                        <div className="col-lg-6 col-sm-6 col-xs-12 text-center" key={index}>
                                            <ZoomIn>
                                                <div className="csCotent">
                                                    <NavLink to={`/case-studies/${curCS.title.replaceAll(" ", "-")}`}>
                                                        <div className="postThumb">
                                                            {/* {curCS.csImage === null ? */}
                                                            {curCS.csImage &&
                                                            //     <img src="/images/blogGrid/thumb2.jpg" width="555" height="370" alt=""/>
                                                            //   :
                                                                <img src={curCS.csImage.url} width="555" height="370" alt={curCS.csImage?.filename || `Case Study's Image`} loading="lazy"/>
                                                            }
                                                            <div className="postDate caseDate">
                                                                <h1>{curCS.createdDate}</h1>
                                                                <p>{curCS.createdMonth}</p>
                                                            </div>
                                                        </div>
                                                    </NavLink>
                                                    <div className="postContent two">
                                                        <h3><NavLink to={`/case-studies/${curCS.title.replaceAll(" ", "-")}`}>{curCS.title}</NavLink></h3>
                                                        <p>{curCS.summary}</p>
                                                        {/* <div className="postMeta">
                                                            <div className="metaLeft pull-left">
                                                                <i className="icon-user3"></i>
                                                                <span>by</span>
                                                                <NavLink to="/member">{curCS.name}</NavLink>
                                                            </div>
                                                            <div className="metaRight pull-right">
                                                                <p><i className="icon-heart4"></i><span>7</span></p>
                                                            </div>
                                                            <div className="clearfix"></div>
                                                        </div> */}
                                                    </div>
                                                </div>
                                            </ZoomIn>
                                        </div>
                                    )
                                })}
                                <div className="clearfix"></div>
                                {allCS.length > 6 &&
                                    <div className="col-lg-12 text-center">
                                        <a className="defaultButton" onClick={handleLoadMore}>{load ? "Load Less" : "Load More"}</a>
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
