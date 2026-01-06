import { useEffect, useRef, useState } from 'react'
import { getReview } from '../../api/databaseApi/reviewApi';
import Subscribe from '../Subscribe'
import Loader2 from '../Loader/Loader2';
import { getProject } from '../../api/databaseApi/portfolioApi';
import { useNavigate } from 'react-router-dom';

export default function Portfolio() {

    const [activeTab, setActiveTab] = useState('about');
    const tabs = [
        { id: 'about', icon: 'icon-bulb', label: 'About' },
        { id: 'testimonials', icon: 'icon-bubble', label: 'Testimonials' },
        { id: 'member', icon: 'icon-diamond2', label: 'Members' },
        { id: 'newsletter', icon: 'icon-pen2', label: 'Newsletter' },
    ];

    const [reviewLoading, setReviewLoading] = useState(true);
    const [review, setReview] = useState([]);

    const tabpanelRef = useRef(null);
    const scrollToSection = (ref)=>{
        const element = ref.current;
        if (element && window.innerWidth < 991) {
            const yOffset = window.innerWidth < 991 ? -120 : null;
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    const fetchReview = async()=>{
        try {
            const res = await getReview();
            setReview(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setReviewLoading(false);
        }
    }

    useEffect(()=>{
        fetchReview();
    }, []);

    const [portfolio, setPortfolio] = useState([]);
    const [portLoading, setPortLoading] = useState(true);
    const navigate = useNavigate();

    const fetchPortfolio = async()=>{
        try {
            const res = await getProject();
            const firstFour = Array.isArray(res.data) ? res.data.slice(0, 4) : [];
            setPortfolio(firstFour);
        } catch (error) {
            console.error(error);
        } finally {
            setPortLoading(false);
        }
    }

    const handleViewMore = ()=>{
        navigate("/portfolio");
    }

    useEffect(()=>{
        fetchPortfolio();
    }, [])

  return (
    <section className="tabsGroupArea commonSection">
        <div className="container">
            <div className="row">
                <div className="col-lg-12 col-sm-12 col-xs-12">
                    <div className="tabsContent">
                        {/* <!-- Nav tabs --> */}
                        <ul className="tabNavs text-center fadeInUp" role="tablist">
                            {tabs.map((tab)=>{
                                return <li role="presentation" onClick={()=>{setActiveTab(tab.id); scrollToSection(tabpanelRef)}} key={tab.id} className={activeTab === tab.id ? "active" : ""}><a href={`#${tab.id}`} aria-controls={tab.id} role="tab" data-toggle="tab"><span><i className={tab.icon}></i></span>{tab.label}</a></li>
                            })}
                        </ul>
                        {/* <!-- Tab panes --> */}
                        <div className="tab-content" ref={tabpanelRef}>
                            <div role="tabpanel" className={`tab-pane firstTab ${activeTab === "about" ? "active" : ""}`} id="about">
                                <div className="row">
                                    <div className="col-lg-offset-1 col-lg-3 col-sm-4 col-xs-12">
                                        <div className="singleTabContent text-right">
                                            <h2>Nam liber tempor</h2>
                                            <p>Atvero eoset accusam et justo duo dolores et ea rebum</p>
                                        </div>
                                        <div className="singleTabContent text-right">
                                            <h2>Soluta nobis</h2>
                                            <p>Stet clita kasd gubergren, no sea takimata sanctus ipsum</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-sm-4 col-xs-12 posRele">
                                        <div className="aboutTabImg">
                                            <img src="/images/home/tabImg.png" alt="" />
                                        </div>
                                        <a href="#" className="allFeatureBtn text-center">
                                            All Features
                                        </a>
                                    </div>
                                    <div className="col-lg-3 col-sm-4 col-xs-12">
                                        <div className="singleTabContent text-left">
                                            <h2>Eleifend otion</h2>
                                            <p>Dolor sitmet lorem ipsum dolor sit amet, consetetur elitr</p>
                                        </div>
                                        <div className="singleTabContent text-left">
                                            <h2>Ongue imperdiet</h2>
                                            <p>Diam nonumy eirmodpor inviduntu labore et dolore magna.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div role="tabpanel" className={`tab-pane secondTab ${activeTab === "testimonials" ? "active" : ""}`} id="testimonials">
                                <div className="row">
                                    { reviewLoading ? <Loader2/> 
                                      :
                                        <div className="col-lg-10 col-lg-offset-1 col-sm-offset-1 col-sm-10 col-xs-12 text-center">
                                            <div id="testiCarousel" className="carousel slide" data-ride="carousel">
                                                <ol className="carousel-indicators">
                                                    {review && review.map((curReview, index)=>{
                                                        return (
                                                            <li data-target="#testiCarousel" data-slide-to={index} className={index === 0 ? "active" : ""} key={index}></li>
                                                        )
                                                    })}
                                                </ol>
                                                <div className="carousel-inner" role="listbox">
                                                    {review && review.map((curReview, index)=>{
                                                        const name = curReview.reviewBy.split(" ");
                                                        return (
                                                            <div className={`item ${index === 0 ? "active" : ""}`} key={index}>
                                                                <div className="singleTestiImg">
                                                                    {curReview.profileImage === undefined ? <img src="/images/home/tabTesti.jpg" alt=""/> : <img src={`${import.meta.env.VITE_API_KEY}/api/review/image/${curReview._id}`} alt={curReview.profileImageData?.filename || 'Blog image'}/>}
                                                                </div>
                                                                <div className="quote">
                                                                    <p className="quotation">{curReview.reviewText}</p>
                                                                    <p className="name">-  <span>{name[0]}</span> {name[1]}  -</p>
                                                                </div>
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    }
                                </div>
                            </div>
                            <div role="tabpanel" className={`tab-pane thirdTab ${activeTab === "member" ? "active" : ""}`} id="member">
                                <div className="row">
                                    { portLoading ? <Loader2/> 
                                      :
                                        (portfolio && portfolio.map((curPort, index)=>{
                                            return (
                                                <div className="col-lg-3 col-sm-6 col-xs-12 text-center" key={index}>
                                                    <div className="sinlgeTeam">
                                                        <div className="teamImg">
                                                            {curPort.singleImage === undefined ? <img src="/images/about/team1.jpg" alt=""/> : <img src={`${import.meta.env.VITE_API_KEY}/api/portfolio/image/${curPort._id}`} alt={curPort.singleImage?.filename || 'Portfolio image'}/>}
                                                        </div>
                                                        <div className="teamDetails">
                                                            <h3>{curPort.name}</h3>
                                                            <h5>{curPort.title}</h5>
                                                            <p>{curPort.description}</p>
                                                            <div className="topSocial text-center">
                                                                <ul>
                                                                    <li><a href="#" className="facebook"><i className="fa fa-facebook"></i></a></li>
                                                                    <li><a href="#" className="twitter"><i className="fa fa-twitter"></i></a></li>
                                                                    <li><a href="#" className="google"><i className="fa fa-google"></i></a></li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        }))
                                    }
                                    <div className="col-lg-12 text-center fadeInUp">
                                        <p>View Rest of The Members</p>
                                        <button className="defaultButton mb-5" onClick={handleViewMore}>View More</button>
                                    </div>
                                    {/* <div className="col-lg-3 col-sm-6 col-xs-12 text-center">
                                        <div className="sinlgeTeam">
                                            <div className="teamImg">
                                                <img src="/images/about/team1.jpg" alt=""/>
                                            </div>
                                            <div className="teamDetails">
                                                <h3>Michael Bean</h3>
                                                <h5>director</h5>
                                                <p>Consetetur sadipscing elitr sed diam nonumy.</p>
                                                <div className="topSocial text-center">
                                                    <ul>
                                                        <li><a href="#" className="facebook"><i className="fa fa-facebook"></i></a></li>
                                                        <li><a href="#" className="twitter"><i className="fa fa-twitter"></i></a></li>
                                                        <li><a href="#" className="google"><i className="fa fa-google"></i></a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center">
                                        <div className="sinlgeTeam">
                                            <div className="teamImg">
                                                <img src="/images/about/team2.jpg" alt=""/>
                                            </div>
                                            <div className="teamDetails">
                                                <h3>James Smart</h3>
                                                <h5>Founder</h5>
                                                <p>Invidunt labore et dolore magna aliquyam.</p>
                                                <div className="topSocial text-center">
                                                    <ul>
                                                        <li><a href="#" className="facebook"><i className="fa fa-facebook"></i></a></li>
                                                        <li><a href="#" className="twitter"><i className="fa fa-twitter"></i></a></li>
                                                        <li><a href="#" className="google"><i className="fa fa-google"></i></a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center">
                                        <div className="sinlgeTeam">
                                            <div className="teamImg">
                                                <img src="/images/about/team3.jpg" alt=""/>
                                            </div>
                                            <div className="teamDetails">
                                                <h3>Jinney Bay</h3>
                                                <h5>manager</h5>
                                                <p>Consetetur sadipscing elitr sed diam nonumy.</p>
                                                <div className="topSocial text-center">
                                                    <ul>
                                                        <li><a href="#" className="facebook"><i className="fa fa-facebook"></i></a></li>
                                                        <li><a href="#" className="twitter"><i className="fa fa-twitter"></i></a></li>
                                                        <li><a href="#" className="google"><i className="fa fa-google"></i></a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center">
                                        <div className="sinlgeTeam">
                                            <div className="teamImg">
                                                <img src="/images/about/team4.jpg" alt=""/>
                                            </div>
                                            <div className="teamDetails">
                                                <h3>Samuel Dean</h3>
                                                <h5>ceo</h5>
                                                <p>Invidunt labore et dolore magna aliquyam.</p>
                                                <div className="topSocial text-center">
                                                    <ul>
                                                        <li><a href="#" className="facebook"><i className="fa fa-facebook"></i></a></li>
                                                        <li><a href="#" className="twitter"><i className="fa fa-twitter"></i></a></li>
                                                        <li><a href="#" className="google"><i className="fa fa-google"></i></a></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div> */}
                                </div>
                            </div>
                            <div role="tabpanel" className={`tab-pane forthTab ${activeTab === "newsletter" ? "active" : ""}`} id="newsletter">
                                <div className="row">
                                    <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                                        <Subscribe/>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="clearfix"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}