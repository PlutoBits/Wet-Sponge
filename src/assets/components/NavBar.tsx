import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import WetSponge from "../Wetsponge.webp";
import { Link } from "react-router-dom";
import ProfileImage from "./ProfileImage";
import AccountSettings from "./AccountSettings";
import { useUser } from "./AccountContext";
import Skeleton from "react-loading-skeleton";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { GoBell } from "react-icons/go";

function NavBar() {
  const { loading } = useUser();
  const [SettingPopoverOpener, SetSettingPopoverOpener] = useState(false);
  const { pathname } = useLocation();
  const inOnAccount = pathname.startsWith("/Account");
  const tabs = ["Home", "Magazine", "Music", "Cafe", "About"];
  return (
    <>
      <div className="NavBar">
        <div className="first-child">
          <Link to={"/Home"} className="logo">
            <img
              className="LogoIcon"
              src={WetSponge}
              style={{ width: `44px`, height: `44px` }}
              alt="Wet Sponge"
            ></img>
            <h1>WET SPONGE</h1>
          </Link>
        </div>

        <div className="second-Child">
          <div className="tabs">
            {tabs.map((tab) => (
              <NavLink
                key={tab}
                to={`/${tab}`}
                className={({ isActive }) =>
                  isActive ? "Tabs Active" : "Tabs"
                }
              >
                {tab}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="third-child">
          <button className="notification NavButton" aria-label="Notifications">
            <GoBell />
          </button>
          <button aria-label="Search" className="NavButton">
            <HiMagnifyingGlass />
          </button>
          {inOnAccount ? (
            <button
              className="ProfileChip"
              aria-label="Account"
              onClick={() => SetSettingPopoverOpener(!SettingPopoverOpener)}
            >
              {loading ? (
                <Skeleton
                  circle
                  height={"7rem"}
                  width={"7rem"}
                  highlightColor="#333"
                />
              ) : (
                <ProfileImage />
              )}
            </button>
          ) : (
            <NavLink
              className="ProfileChip"
              to={"/Account"}
              aria-label="Account"
            >
              <ProfileImage />
            </NavLink>
          )}
        </div>
      </div>

      {SettingPopoverOpener && (
        <div
          className="barrier"
          onClick={() => SetSettingPopoverOpener(false)}
        />
      )}
      <AccountSettings
        open={SettingPopoverOpener}
        onClose={() => SetSettingPopoverOpener(false)}
        cid="AccountSettings2"
      />
    </>
  );
}

export default NavBar;
