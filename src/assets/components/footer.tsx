import { Link } from "react-router-dom";
import { ButtonData } from "../types/Types";

function Footer() {
  return (
    <div className="AboutFooter">
      <div className="lineBorder"></div>
      <div className="AboutButtonGrid">
        {ButtonData.map((Data) =>
          Data.url.startsWith("https:") ? (
            <a
              href={Data.url}
              className="AboutButton"
              target="_blank"
              rel="noopener noreferrer"
            >
              {Data.Name}
            </a>
          ) : (
            <Link to={Data.url} className="AboutButton">
              {Data.Name}
            </Link>
          ),
        )}
      </div>
    </div>
  );
}

export default Footer;
