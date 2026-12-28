import NotFoundItem from "../components/Face";
import Snowfall from "react-snowfall";

function NotFoundPage({
  message,
  type = "PAGE",
  fullType = "PAGE NOT FOUND",
  ErrorNum = "404",
  reload = false,
}: {
  message?: string;
  type?: string;
  fullType?: string;
  ErrorNum?: string;
  reload?: boolean;
}) {
  return (
    <>
      <div className="showFellBackground">
        <Snowfall
          snowflakeCount={120}
          radius={[0.5, 2.0]}
          speed={[0.5, 1.5]}
          wind={[-0.5, 1.0]}
          color="rgba(255, 255, 255, 0.4)"
        />
      </div>
      <div className="NotFoundShall">
        <NotFoundItem heigth={70} type="sad" />
        <h1 className="title">
          {fullType !== "PAGE NOT FOUND" ? fullType : `${type} NOT FOUND`}
        </h1>
        <p className="handing">
          {message
            ? message
            : "You went too deep into Wet Sponge that you came to an end."}
        </p>
        <h1 className="aboutwebsite">{ErrorNum}</h1>
        {reload && (
          <button
            onClick={() => window.location.reload()}
            className="NotFoundReloadButton"
          >
            Reload
          </button>
        )}
      </div>
    </>
  );
}

export default NotFoundPage;
