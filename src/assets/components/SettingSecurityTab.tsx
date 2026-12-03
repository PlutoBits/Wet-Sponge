import react from "react";
import { IoIosMenu } from "react-icons/io";

function SettingSecurityTab({
  setSiderType,
  SiderType,
  setNavBarOpen,
  NavBarOpen,
}: {
  setSiderType: react.Dispatch<React.SetStateAction<string>>;
  SiderType: string;
  NavBarOpen: boolean;
  setNavBarOpen: react.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className="ProfileContainer">
      <div
        className={`ProfileContainerLeft ${SiderType !== "none" ? "open" : undefined}`}
      >
        <div className="SettingsRightInfo">
          <button onClick={() => setNavBarOpen(!NavBarOpen)}>
            <IoIosMenu />
          </button>
          <span>
            <h1>Security</h1>
            <p>Manage your account's security settings.</p>
          </span>
        </div>
      </div>
    </div>
  );
}

export default SettingSecurityTab;
