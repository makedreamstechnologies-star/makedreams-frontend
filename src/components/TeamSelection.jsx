import { useEffect, useState } from 'react'
import { getMember } from '../api/databaseApi/memberApi';
import Loader2 from './Loader/Loader2';
import { NavLink } from 'react-router-dom';
import FadeInUp from './animations/FadeInUp';

export default function TeamSelection() {

    const [member, setMember] = useState([]);
    const [memLoading, setMemLoading] = useState(true);

    const fetchMember = async()=>{
        try {
            const res = await getMember();
            const firstFour = Array.isArray(res.data) ? res.data.slice(0, 4) : [];
            setMember(firstFour);
        } catch (error) {
            console.error(error);
        } finally {
            setMemLoading(false);
        }
    };

    useEffect(()=>{
        fetchMember();
    }, []);

  return (
    <>
        {memLoading ?
            <Loader2/>
          :
            <section className="teamArea commonSection">
                <div className="container">
                    <FadeInUp>
                    <div className="row">
                        <div id="teamCarousel" className="carousel slide" data-ride="carousel">
                            {/* <!-- Indicators --> */}
                            {/* <ol className="carousel-indicators">
                                <li data-target="#teamCarousel" data-slide-to="0" className="active"></li>
                                <li data-target="#teamCarousel" data-slide-to="1"></li>
                                <li data-target="#teamCarousel" data-slide-to="2"></li>
                                <li data-target="#teamCarousel" data-slide-to="3"></li>
                                <li data-target="#teamCarousel" data-slide-to="4"></li>
                            </ol> */}

                            {/* <!-- Wrapper for slides --> */}
                            <div className="carousel-inner" role="listbox">
                                <div className="item active">
                                    {member && member.map((curMem, index)=>{
                                        return (
                                            <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="300ms" key={index}>
                                                <div className="sinlgeTeam">
                                                    <div className="teamImg profileImg">
                                                        {/* <img src="/images/about/team1.jpg" alt=""/> */}
                                                        <img src={curMem.profileImage?.url} width="262" height="262" alt={curMem.profileImage?.filename || 'Profile image'}/>
                                                    </div>
                                                    <div className="teamDetails">
                                                        <h3>{curMem.name}</h3>
                                                        <h5>{curMem.designation}</h5>
                                                        <p>{curMem.description}</p>
                                                        <div className="topSocial text-center">
                                                            <ul>
                                                                <li><a href={curMem?.url} className="linkedin" target="_blank"><i className="fa fa-linkedin"></i></a></li>
                                                                {/* <li><a href="#" className="facebook"><i className="fa fa-facebook"></i></a></li>
                                                                <li><a href="#" className="twitter"><i className="fa fa-twitter"></i></a></li>
                                                                <li><a href="#" className="google"><i className="fa fa-google"></i></a></li> */}
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="300ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="350ms">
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
                                    {/* <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="400ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="450ms">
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
                                {/* <div className="item">
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="300ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="350ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="400ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="450ms">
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
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="300ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="350ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="400ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="450ms">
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
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="300ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="350ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="400ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="450ms">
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
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="300ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="350ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="400ms">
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
                                    <div className="col-lg-3 col-sm-6 col-xs-12 text-center wow fadeInUp" data-wow-duration="700ms" data-wow-delay="450ms">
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
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                    </FadeInUp>
                    <FadeInUp>
                        <div className="col-lg-12 text-center">
                            <NavLink to="/team" className="defaultButton">View More</NavLink>
                        </div>
                    </FadeInUp>
                </div>
            </section>
        }
    </>
  )
}
