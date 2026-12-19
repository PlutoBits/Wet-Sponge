import { GoDotFill } from "react-icons/go";

function Loader() {
  return (
    <span className="dots">
      <span>
        <GoDotFill />
      </span>
      <span>
        <GoDotFill />
      </span>
      <span>
        <GoDotFill />
      </span>
    </span>
  );
}

export default Loader;
