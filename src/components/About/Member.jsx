import { useEffect, useState } from 'react'
import Breadcrumb from '../Breadcrumb';
import { getMember } from '../../api/databaseApi/memberApi';
import Loader2 from '../Loader/Loader2';
import FadeInUp from '../animations/FadeInUp';

export default function Member() {

    const [member, setMember] = useState([]);
    const [memLoading, setMemLoading] = useState(true);

    const fetchMember = async()=>{
        try {
            const res = await getMember();
            setMember(res.data);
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
        <Breadcrumb title="Team" sub2="Team"/>
        {memLoading ?
            <Loader2/>
          :
            <section className="colleagueArea commonSection">
                <div className="container">
                    {member && member.length !==0 ?
                        <>
                            <div className="row">
                                <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                                    <FadeInUp>
                                        <h2 className="commonTittle ">Meet Our Team</h2>
                                    </FadeInUp>
                                    <FadeInUp delay={0.35}>
                                        <p className="subTittle">A team of innovators dedicated to building meaningful digital experiences.</p>
                                    </FadeInUp>
                                </div>
                            </div>
                            <div className="row">
                                <div className="d-flex flex-wrap justify-content-center">
                                    {member && member.map((curMem, index)=>{
                                        return (
                                            <div className="col-lg-3 col-sm-6 col-xs-12 text-center teamCard" key={index}>
                                                <FadeInUp delay={0.3 + (index % 4) * 0.05}>
                                                    <div className="sinlgeTeam">
                                                        <div className="profileImg">
                                                            {/* {curMem.profileImage.url ? } */}
                                                            {curMem.profileImage ?
                                                                <img src={curMem.profileImage?.url} width="262" height="262" alt="Member's Image"/>
                                                              :
                                                                <img src="/images/about/dummy_male.webp" width="262" height="262" alt=""/>
                                                            }
                                                            {/* {curMem.profileImage &&
                                                                <img src={curMem.profileImage?.url} width="262" height="262" alt="" loading="lazy"/>
                                                            } */}
                                                        </div>
                                                        <div className="teamDetails">
                                                            <h3>{curMem.name.split(" ")[0]}</h3>
                                                            <h4>{curMem.name.split(" ")[1]}</h4>
                                                            {/* <h3>{curMem.name}</h3> */}
                                                            <h5>{curMem.designation}</h5>
                                                            {/* <div className="topSocial2 text-center">
                                                                {curMem.url.length !== 0 ?
                                                                    <ul>
                                                                        <li><a href={curMem.url} className="linkedin" target="_blank">LinkedIn</a>
                                                                        </li>
                                                                    </ul>
                                                                    : null
                                                                }
                                                            </div> */}
                                                        </div>
                                                    </div>
                                                </FadeInUp>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </>
                      :
                        <FadeInUp>
                            <div className="singleTesti text-center">
                                <h2>Coming <span>Soon</span></h2>
                            </div>
                        </FadeInUp>
                    }
                </div>
            </section>
        }
    </>
  )
}
