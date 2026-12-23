import { IoIosMenu } from "react-icons/io";
import react, { useEffect, useState } from "react";
import { togglePrivacy, ValuePrivacy } from "#/Config/Functions";
import { toast } from "react-toastify";

function SettingPrivacy({
  setNavBarOpen,
  NavBarOpen,
}: {
  setNavBarOpen: react.Dispatch<react.SetStateAction<boolean>>;
  NavBarOpen: boolean;
}) {
  const [Check, setCheck] = useState(false);

  useEffect(() => {
    ValuePrivacy()
      .then((ok) => setCheck(ok))
      .catch((e) => {
        toast.error("can't fetch settings.");
        console.error("can't fetch settings.", e);
      });
  }, []);

  return (
    <div className="ProfileContainer">
      <div className={`ProfileContainerLeft`}>
        <div className="SettingsRightInfo">
          <button onClick={() => setNavBarOpen(!NavBarOpen)}>
            <IoIosMenu />
          </button>
          <span>
            <h1>Privacy</h1>
            <p>Manage your privacy settings of your account.</p>
          </span>
        </div>
        <div className="Linee Line"></div>
        <span className="CheckBox">
          <p>Allow others to see your watchlists.</p>
          <input
            type="checkbox"
            checked={Check}
            onChange={(e) => {
              (setCheck(e.target.checked), togglePrivacy(e.target.checked));
            }}
          />
        </span>
      </div>
    </div>
  );
}

export default SettingPrivacy;
