import { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import type { ReactElement } from "react";

type OptionContainerProp = {
  OptionMap: {
    name: string;
    action: () => void;
    type: string;
    icon: ReactElement;
  }[];
};

function OptionContainer({ OptionMap }: OptionContainerProp) {
  const [clicked, setClicked] = useState<string | null>(null);
  const [tap, setTap] = useState(0);

  function handleClick(option: { name: string }) {
    setClicked(option.name);
    setTap((t) => t + 1);
    setTimeout(() => setClicked(null), 1000);
  }

  return (
    <>
      <div className="OptionContainer">
        {OptionMap.map((option, key) => (
          <button
            className={"DataOption"}
            onClick={() => {
              handleClick({ name: option.name });
              option.action();
            }}
            key={key}
            data-state={OptionMap.length - 1 === key ? "Bottom" : undefined}
          >
            <span>
              <div>{option.icon}</div>
              <p>{option.name}</p>
            </span>
            <IoIosArrowForward
              key={tap}
              className={clicked === option.name ? "clicked" : ""}
            />
          </button>
        ))}
      </div>
    </>
  );
}

export default OptionContainer;
