export default function BreadcumLoaderAdmin({ background, after=true }) {
  return (
    <>
    {/* // // <section className="blogSidebarArea loader2 commonSection">
    // <section className={`loader2 commonSection ${after ? "loaderAfter" : ""}`} style={{background: background}}>
    //   <div className="singleTesti text-center">
    //     <h2 className="tp-loader spinner0"></h2>
    //   </div>
    // </section> */}
    <section className="breadCrumArea">
        <div className="container">
            <div className="row">
                <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
                    <h1>Admin</h1>
                </div>
            </div>
        </div>
    </section>
    <section className={`loader2 commonSection ${after ? "loaderAfter" : ""}`} style={{background: background}}>
        <div className="singleTesti text-center">
            <h2 className="tp-loader spinner0"></h2>
        </div>
    </section>
    </>
  )
};