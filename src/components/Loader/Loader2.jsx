export default function Loader2({ background, after=true }) {
  return (
    // // <section className="blogSidebarArea loader2 commonSection">
    <section className={`loader2 commonSection ${after ? "loaderAfter" : ""}`} style={{background: background}}>
      <div className="singleTesti text-center">
        <h2 className="tp-loader spinner0"></h2>
      </div>
    </section>
  )
};