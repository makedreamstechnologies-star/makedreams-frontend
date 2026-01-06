import FadeInUp from "../../animations/FadeInUp";
import SkillCanvas from "./SkillCanvas";

export default function Skill() {
  return (
    <>
      <section className="skillArea commonSection">
        <div className="overlay"></div>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-sm-12 col-xs-12 text-center">
              <FadeInUp>
                <h2 className="commonTittle white">
                  Our<span>skills</span>
                </h2>
              </FadeInUp>
              <FadeInUp delay={0.35}>
                <p className="subTittle">
                  Driven by expertise, guided by innovation, and committed to excellence.
                </p>
              </FadeInUp>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-4 col-sm-12 col-xs-12 text-center">
              <FadeInUp>
                <div className="singleSkill">
                  <SkillCanvas
                    size={270}
                    value={0.9}
                    gradientStart="#e2396f"
                    gradientEnd="#f7d2deff"
                    // gradientStart="#DF3F31"
                    // gradientEnd="#FBC877"
                  />
                  <p>Full Stack</p>
                  <p className="pt-5">Development</p>
                  {/* <p>html,css</p> */}
                </div>
              </FadeInUp>
            </div>

            <div className="col-lg-4 col-sm-12 col-xs-12 text-center">
              <FadeInUp delay={0.35}>
                <div className="singleSkill">
                  <SkillCanvas
                    size={270}
                    value={0.95}
                    gradientStart="#e2396f"
                    gradientEnd="#f7d2deff"
                  />
                  <p>Flutter</p>
                </div>
              </FadeInUp>
            </div>

            <div className="col-lg-4 col-sm-12 col-xs-12 text-center">
              <FadeInUp delay={0.4}>
                <div className="singleSkill">
                  <SkillCanvas
                    size={270}
                    value={0.83}
                    gradientStart="#e2396f"
                    gradientEnd="#f7d2deff"
                  />
                  <p>Laravel</p>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>
      <div className="reverse-triangle overlay2"></div>
    </>
  );
}