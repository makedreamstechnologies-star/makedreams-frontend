import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { getCS } from '../../api/databaseApi/caseStudyApi';
import Loader2 from '../Loader/Loader2';
import Breadcrumb from '../Breadcrumb'
import ZoomIn from '../animations/ZoomIn';
import FadeInUp from '../animations/FadeInUp';
// import useLoadMore from '../../hooks/useLoadMore';

export default function CaseStudy() {

    const csCount = 4;
    const [allCS, setAllCS] = useState([]);
    const [visibleCount, setVisibleCount] = useState(csCount);
    const [csLoading, setCSLoading] = useState(true);

    const fetchCS = async()=>{
        try {
            const res = await getCS();
            setAllCS(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setCSLoading(false);
        }
    }

    useEffect(()=>{
        fetchCS();
    }, []);

    // const {visibleData, handleLoadMore, hasMore} = useLoadMore(allCS, csCount);

    const visibleCS = allCS.slice(0, visibleCount);

    // Load more data
    // const loadMoreData = (load)=>{
    //     if (load) {
    //         setCS(prev => [...prev, ...allCS.slice(6)]);
    //     } else {
    //         setCS(allCS.slice(0, 6));
    //     }
    // };

    // useEffect(()=>{
    //     loadMoreData(load);
    // }, [load]);

    const handleLoadMore =()=>{
        setVisibleCount(prev => prev + csCount);
    }

  return (
    <>
        <Breadcrumb title="Case Studies" sub2="Case Studies"/>
        { csLoading ? <Loader2/>
          :
            <section className="blogGridArea commonSection">
                <div className="container">
                    <div className={`row  ${visibleCS.length === 1 ? "justify-content-center" : ""}`}>
                        {visibleCS && visibleCS.length !==0 ?
                            <>
                                { visibleCS && visibleCS.map((curCS, index)=>{
                                    return(
                                        <div className="col-lg-6 col-sm-6 col-xs-12 text-center" key={index}>
                                            <ZoomIn>
                                                <div className="csCotent">
                                                    <NavLink to={`/case-studies/${curCS.title.replaceAll(" ", "-")}`}>
                                                        <div className="postThumb">
                                                            {curCS.csImage?.url ?
                                                                <img src={curCS.csImage.url} width="555" height="370" alt={curCS.csImage?.filename || `Case Study's Image`}/>
                                                                :
                                                                <img src={`${import.meta.env.VITE_API_KEY}/${curCS.csImage.path}`} width="555" height="370" alt={curCS.csImage?.filename || `Case Study's Image`}/>
                                                            }
                                                            <div className="postDate caseDate">
                                                                <h1>{curCS.createdDate}</h1>
                                                                <p>{curCS.createdMonth}</p>
                                                            </div>
                                                        </div>
                                                    </NavLink>
                                                    <div className="postContent">
                                                        <h3><NavLink to={`/case-studies/${curCS.title.replaceAll(" ", "-")}`}>{curCS.title}</NavLink></h3>
                                                        {curCS.summary.length > 180 ? <p className="">{curCS.summary.substring(0, 181)}...</p> : <p className="">{curCS.summary}</p>}
                                                    </div>
                                                </div>
                                            </ZoomIn>
                                        </div>
                                    )
                                })}
                                <div className="clearfix"></div>
                                {visibleCS.length < allCS.length &&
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
