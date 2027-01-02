import { NavLink, useLocation } from "react-router-dom";
import { TiHome } from "react-icons/ti";
import { LuNotebook } from "react-icons/lu";
import { RiNeteaseCloudMusicLine } from "react-icons/ri";
import { CiCoffeeCup } from "react-icons/ci";
import { HiOutlineBookmark } from "react-icons/hi";
import { AiOutlineAppstore } from "react-icons/ai";
import { useEffect, useRef, useState } from "react";

function Dock() {
  const tabs = [
    {
      name: "Home",
      element: <TiHome />,
    },
    {
      name: "Magazine",
      element: <HiOutlineBookmark />,
    },
    {
      name: "Music",
      element: <RiNeteaseCloudMusicLine />,
    },
    {
      name: "Cafe",
      element: <CiCoffeeCup />,
    },
    {
      name: "About",
      element: <AiOutlineAppstore />,
    },
  ];
  const [UpOffset, SetUpOffSet] = useState(0);
  const [LeftOffset, SetLeftOffSet] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => {
    const Target = document.getElementById(pathname.replace("/", ""));
    SetUpOffSet(Target?.offsetTop ?? 0);
    SetLeftOffSet(Target?.offsetLeft ?? 0);
  }, [pathname]);

  return (
    <div className="OutterDock">
      <div className="Dock">
        <div className="DocTabs">
          <div
            className="DockPillSilder"
            style={{ top: UpOffset, left: LeftOffset }}
          ></div>
          {tabs.map((tab, key) => (
            <NavLink
              to={`/${tab.name}`}
              className={({ isActive }) =>
                isActive ? "DockTab DockTabActive" : "DockTab"
              }
              id={tab.name}
              key={key}
            >
              {tab.element}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dock;
