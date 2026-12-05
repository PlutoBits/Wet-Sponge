import { useEffect, useRef, useState } from "react";
import { useUser } from "./AccountContext";
import AccountSettingsBox from "./AccountSettingsBox";
import ProfileCard from "./SettingComponents/AccountSettingProfileCard.tsx";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/Config/FirebaseConfig";
import { toast } from "react-toastify";
import { tabs } from "../types/Types.tsx";
import SettingNavBar from "@/assets/components/SettingComponents/settingNavBar.tsx";
import SettingProfileTab from "./SettingComponents/settingProfileTab.tsx";
import SettingSecurityTab from "./SettingComponents/SettingSecurityTab.tsx";
import SettingDetail from "./SettingComponents/settingDetail.tsx";
import SettingPrivacy from "./SettingComponents/SettingPrivacy.tsx";

function AccountSettings({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: () => void;
}) {
  const wasSignedIn = useRef(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const TabRef = useRef<(HTMLButtonElement | null)[]>([]);
  const NavTabRef = useRef<(HTMLButtonElement | null)[]>([]);
  const { UserData } = useUser();
  const [Change, setChange] = useState("Profile");
  const [indicatorTop, setIndicatorTop] = useState(0);
  const [SiderType, setSiderType] = useState("none");
  const activeIndex = tabs.findIndex((tab) => tab.name === Change);
  const [NavBarOpen, setNavBarOpen] = useState(false);

  /* MenuCloser */
  const CloseMenu = () => {
    onClose?.();
    menuRef.current?.hidePopover();
  };
  /* popover effect */
  useEffect(() => {
    if (!menuRef.current) return;

    if (open) {
      menuRef.current.showPopover();
    } else {
      menuRef.current.hidePopover();
    }
  }, [open]);
  /* bar effect */
  useEffect(() => {
    const inlineBtn = TabRef.current[activeIndex];
    const navBtn = NavTabRef.current[activeIndex];
    const btn = inlineBtn?.offsetParent ? inlineBtn : navBtn;
    if (btn) {
      setIndicatorTop(btn.offsetTop);
    }
  }, [activeIndex, open]);
  /* sign out listener */
  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        wasSignedIn.current = true;
      } else if (wasSignedIn.current) {
        CloseMenu();
        toast.info("You've been signed out. Sign in again.");
      }
    });
  }, []);

  return (
    <>
      <div
        className="AccountSettings"
        id="AccountSettings"
        popover="manual"
        ref={menuRef}
      >
        <span>
          <SettingNavBar
            indicatorTop={indicatorTop}
            TabRef={TabRef}
            Change={Change}
            onCLick={(tab) => {
              (setChange(tab), setNavBarOpen(false));
            }}
            open={NavBarOpen}
          />
          {NavBarOpen && (
            <div
              className="Settingbarrier"
              onClick={() => setNavBarOpen(false)}
            />
          )}
          <div className="AccountSettingsContainer">
            <div className="AccountSettingsContainerLeft">
              <ProfileCard
                AccountData={{
                  username: UserData.username,
                  display: UserData.displayName,
                  Bio: UserData.Bio,
                }}
              />
              <div className="Line"></div>
              <span>
                <div
                  className="AccountSettingsActiveIndicator"
                  style={{ top: indicatorTop }}
                />
                {tabs.map((tab, i) => (
                  <AccountSettingsBox
                    Conent={tab.name}
                    ConentIcon={tab.icon}
                    key={i}
                    index={i}
                    Change={Change}
                    TabRef={NavTabRef}
                    onClick={() => setChange(tab.name)}
                  />
                ))}
              </span>
            </div>
            <div className="AccountSettingsContainerRight bigg">
              {Change == "Profile" ? (
                <SettingProfileTab
                  setSiderType={setSiderType}
                  SiderType={SiderType}
                  NavBarOpen={NavBarOpen}
                  setNavBarOpen={setNavBarOpen}
                />
              ) : Change == "Security" ? (
                <SettingSecurityTab
                  setSiderType={setSiderType}
                  SiderType={SiderType}
                  NavBarOpen={NavBarOpen}
                  setNavBarOpen={setNavBarOpen}
                />
              ) : Change == "Detail" ? (
                <SettingDetail
                  NavBarOpen={NavBarOpen}
                  setNavBarOpen={setNavBarOpen}
                />
              ) : Change == "Privacy" ? (
                <SettingPrivacy
                  NavBarOpen={NavBarOpen}
                  setNavBarOpen={setNavBarOpen}
                />
              ) : (
                <p></p>
              )}
            </div>
          </div>
        </span>
      </div>
    </>
  );
}

export default AccountSettings;
