
export default function AdminFooter() {
  return (
    <footer className="footerArea">
        <section className="footerTop commonSection">
            <div className="overlay"></div>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                        <div className="footerContent">
                                <h2>{import.meta.env.VITE_COMPANY_NUMBER}</h2>
                                <a className="text-wrap" href={`mailto:${import.meta.env.VITE_COMPANY_EMAIL}`}>{import.meta.env.VITE_COMPANY_EMAIL}</a>
                                <p>{import.meta.env.VITE_COMPANY_ADDRESS}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className="copyRight">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                        <p>&copy; {new Date().getFullYear()} Makedreams Technologies. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </section>
    </footer>
  )
}