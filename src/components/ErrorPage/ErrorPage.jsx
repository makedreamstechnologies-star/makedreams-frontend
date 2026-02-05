import Header from '../layout/Header'
import ScrollToTop from '../ScrollToTop'
import BactToTop from '../BactToTop'
import Breadcrumb from '../Breadcrumb'
import { title } from '../TitleFunction'
import FadeInUp from '../animations/FadeInUp'
import Footer2 from '../layout/Footer2'

export default function ErrorPage() {

    title("404 | Makedreams Technologies");

  return (
    <>
        <div className="boxWrapper">
            <ScrollToTop/>
            <Header/>
            <Breadcrumb title="404" sub2="404"/>
            <section className="fourZeroArea">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                            <FadeInUp>
                                <h1>404</h1>
                            </FadeInUp>
                            <FadeInUp>
                                <h2>Ups, Page Not Found</h2>
                            </FadeInUp>
                            <FadeInUp delay={0.4}>
                                <p>We're sorry, but the page you were looking for does not exist.</p>
                            </FadeInUp>
                        </div>
                    </div>
                </div>
            </section>
            <Footer2/>
            <BactToTop/>
        </div>
    </>
  )
}