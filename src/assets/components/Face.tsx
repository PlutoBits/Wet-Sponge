import { useState } from "react";
import { FaX } from "react-icons/fa6";

type NotFoundItemProm = {
  width?: number | string;
  heigth?: number | string;
  classis?: string;
  padding?: number;
  text?: string;
  type?: string;
  margin?: string;
};

function Face({
  width,
  heigth,
  classis,
  padding = 0,
  text,
  type,
  margin,
}: NotFoundItemProm) {
  const [typeState] = useState(type);
  if (typeState == "sad") {
    return (
      <>
        <div
          className={`${classis} Face`}
          style={{
            width:
              typeof width === "number"
                ? `${width}px`
                : typeof width === "string"
                  ? width
                  : "100px",
            height:
              typeof heigth === "number"
                ? `${heigth}px`
                : typeof heigth === "string"
                  ? heigth
                  : "100px",
            padding: `0 ${padding}px`,
            margin: margin,
          }}
        >
          <span className="eyeRow">
            <div className="leftEye">
              <FaX />
            </div>
            <div className="rightEye">
              <FaX />
            </div>
          </span>
          <span className="Mouth">{"("}</span>
          {text ? <div className="text handing">{text}</div> : null}
        </div>
      </>
    );
  } else if (typeState == "happy") {
    return (
      <>
        <div
          className={`${classis} Face`}
          style={{
            width: `${width}px`,
            height: `${heigth}px`,
            padding: `0 ${padding}px`,
          }}
        >
          <span className="eyeRow">
            <div className="leftEye">
              <div className="eye">{"("}</div>
            </div>
            <div className="rightEye">
              <div className="eye">{"("}</div>
            </div>
          </span>
          <span className="Mouth">{")"}</span>
          {text ? <div className="text handing">{text}</div> : null}
        </div>
      </>
    );
  } else {
    return (
      <div
        className={`${classis} Face`}
        style={{
          width: `${width}px`,
          height: `${heigth}px`,
          padding: `0 ${padding}px`,
        }}
      >
        <span className="eyeRow">
          <div className="leftEye">
            <div className="eye">{"("}</div>
          </div>
          <div className="rightEye">
            <div className="eye">{"("}</div>
          </div>
        </span>
        <span className="Mouth">{")"}</span>
        {text ? <div className="text handing">{"unkown"}</div> : null}
      </div>
    );
  }
}

export default Face;
