import Article from "../components/Article";
import { ArticleData } from "../types/Types";
import Footer from "../components/footer";

function About() {
  return (
    <>
      <div
        className="intro"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          marginBottom: "auto",
        }}
      >
        <div>
          <div className="handing">ABOUT</div>
          <div className="title">Wet Sponge</div>
          <div className="aboutwebsite">
            Creating original manga, animation, and music under one creative
            studio.
          </div>
          <div className="AboutContainer">
            {ArticleData.map((Data, key) => (
              <Article
                Articletitle={Data.Articletitle}
                Articledescription={Data.Articledescription}
                index={key}
                key={key}
              ></Article>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default About;
