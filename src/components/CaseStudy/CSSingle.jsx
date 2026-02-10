import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSingleCS } from '../../api/databaseApi/caseStudyApi';
import Loader2 from '../Loader/Loader2';
import Breadcrumb from '../Breadcrumb';
import FadeInUp from '../animations/FadeInUp';

export default function CSSingle() {

    const params = useParams();
    const [csLoading, setCSLoading] = useState(true);
    const [cs, setCS] = useState([]);

    //Getting the CS Details
    const fetchCS = async()=>{
        try {
            const res = await getSingleCS(params.id.replaceAll("-", " "));
            setCS(res.data);
        } catch (error) {
            console.error("Error while fetching Case Study's data: ", error);
        } finally {
            setCSLoading(false);
        }
    }

    useEffect(() => {
        fetchCS();
    }, [params.id]);

  return (
    <>
        <Breadcrumb title="Case Study" subWithNav="Case Studies" sub2="Case Study"/>
        { csLoading ?
            <Loader2/>
          :
            <>
                {/* <Breadcrumb title={cs.title} subWithNav="case study" sub2={cs.title}/> */}
                <section className="blogSidebarArea commonSection postPage">
                    <div className="container">
                        <div className="row">
                            <div className="blogSidbarPost">
                                <FadeInUp>
                                    <h2>{cs.title}</h2>
                                </FadeInUp>
                                <FadeInUp delay={0.35}>
                                    <ul className="blogAuthor blogCategory">
                                        <li><i className="icon-calendar3"></i><a>{cs.createdOn}</a></li>
                                    </ul>
                                </FadeInUp>
                                <div className="col-lg-8 col-sm-8 col-xs-12">
                                    <FadeInUp delay={0.4}>
                                        <div className="blogPostThumb">
                                            {cs.csImage?.url ?
                                                <img src={cs.csImage.url} width="740" height="493" alt={cs.csImage?.filename || `Case Study's Image`}/>
                                                :
                                                <img src={`${import.meta.env.VITE_API_KEY}/${cs.csImage.path}`} width="740" height="493" alt={cs.csImage?.filename || `Case Study's Image`}/>
                                            }
                                        </div>
                                    </FadeInUp>
                                </div>
                                <div className="col-lg-12 col-sm-12 col-xs-16">
                                    <FadeInUp>
                                        <div className="blogPostContent">
                                            {/* <h5>{cs.summary}</h5> */}
                                            {/* For CKeditor Output */}
                                            {/* <div className="mt-5" dangerouslySetInnerHTML={{ __html: cs.description }} /> */}
                                            {cs.description[0] === "<" ? <div dangerouslySetInnerHTML={{ __html: cs.description }} /> : <p>{cs.description}</p>}
                                        </div>
                                    </FadeInUp>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        }
    </>
  )
}