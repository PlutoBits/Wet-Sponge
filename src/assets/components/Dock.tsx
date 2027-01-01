import { Link } from "react-router-dom";
import { TiHome } from "react-icons/ti";
import { LuNotebook } from "react-icons/lu";

function Dock() {
  const tabs = [
    {
      name: "Home",
      element: <TiHome />,
    },
    {
      name: "Magazine",
      element: <LuNotebook />,
    },
    {
      name: "Music",
    },
    {
      name: "Cafe",
    },
    {
      name: "About",
    },
  ];
  return (
    <div className="Dock">
      <div className="DocTabs">
        {tabs.map((tab) => (
          <Link to={`/${tab.name}`} className="DockTab"></Link>
        ))}
      </div>
    </div>
  );
}

export default Dock;
