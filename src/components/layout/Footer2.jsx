import FadeInUp from '../animations/FadeInUp'

export default function Footer2() {
  return (
    <footer className="footerArea">
        <section className="footerTop commonSection">
            <div className="overlay"></div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                        <div className="footerContent">
                            <FadeInUp>
                                <h2>{import.meta.env.VITE_COMPANY_NUMBER}</h2>
                            </FadeInUp>
                            <FadeInUp delay={0.35}>
                                <a className="text-wrap" href={`mailto:${import.meta.env.VITE_COMPANY_EMAIL}`}>{import.meta.env.VITE_COMPANY_EMAIL}</a>
                            </FadeInUp>
                            <FadeInUp delay={0.4}>
                                <p>{import.meta.env.VITE_COMPANY_ADDRESS}</p>
                            </FadeInUp>
                            <div className="copyRight">
                                <div className="container">
                                    <div className="row">
                                        <FadeInUp delay={0.45}>
                                            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                                                <p>&copy; {new Date().getFullYear()} Makedreams Technologies. All rights reserved.</p>
                                            </div>
                                        </FadeInUp>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* <section className="copyRight">
            <div className="container">
                <div className="row">
                    <FadeInUp>
                        <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                            <p>&copy; {new Date().getFullYear()} Makedreams Technologies. All rights reserved.</p>
                        </div>
                    </FadeInUp>
                </div>
            </div>
        </section> */}
    </footer>
  )
}