import { IoIosMenu } from "react-icons/io";
import react from "react";
import { useUser } from "../AccountContext";
import { Timestamp } from "firebase/firestore";
import { auth } from "#/Config/FirebaseConfig";

function formatDate(timestamp: Timestamp | number | Date) {
  const d =
    typeof timestamp === "object" && "toDate" in timestamp
      ? timestamp.toDate()
      : new Date(timestamp);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

function SettingDetail({
  setNavBarOpen,
  NavBarOpen,
}: {
  setNavBarOpen: react.Dispatch<react.SetStateAction<boolean>>;
  NavBarOpen: boolean;
}) {
  const { UserData } = useUser();
  return (
    <div className="ProfileContainer">
      <div className={`ProfileContainerLeft`}>
        <div className="SettingsRightInfo">
          <button onClick={() => setNavBarOpen(!NavBarOpen)}>
            <IoIosMenu />
          </button>
          <span>
            <h1>Details</h1>
            <p>Details about your Sponge account.</p>
          </span>
        </div>
        <div className="Linee Line"></div>
        <div className="DetailCase">
          <div className="DetailBox">
            <h1>Created At</h1>
            <p>{formatDate(UserData.createdAt)}</p>
          </div>
          <div className="DetailBox">
            <h1>Username</h1>
            <p>{UserData.username}</p>
          </div>
          <div className="DetailBox">
            <h1>Display</h1>
            <p>{UserData.displayName}</p>
          </div>
          <div className="DetailBox">
            <h1>Email</h1>
            <p>{auth.currentUser?.email ?? ""}</p>
          </div>
          <div className="DetailBox">
            <h1>Bio</h1>
            <p>{UserData.Bio}</p>
          </div>
          <div className="HorizontalDetailBox" data-state="Bottom">
            <span>
              <p>{UserData.followers.toString()}</p>
              <h1>Followers</h1>
            </span>
            <span>
              <p>{UserData.following.toString()}</p>
              <h1>Following</h1>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingDetail;
