import ScrollToTop from '../ScrollToTop'
import BactToTop from '../BactToTop'
import { title } from '../TitleFunction'
import FadeInUp from '../animations/FadeInUp'
import AdminFooter from './AdminFooter'

export default function AdminErrorPage() {

    title("404 | Makedreams Technologies");

  return (
    <div className="boxWrapper">
        <ScrollToTop/>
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
        <AdminFooter/>
        <BactToTop/>
    </div>
  )
}