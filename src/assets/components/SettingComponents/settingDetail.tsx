import { IoIosMenu } from "react-icons/io";
import react from "react";
import DataContainer from "../DataContainer";
import { useUser } from "../AccountContext";
import { Timestamp } from "firebase/firestore";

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
  const DataMap = [
    {
      name: "Created At",
      value: formatDate(UserData.createdAt),
    },
    {
      name: "Username",
      value: UserData.username,
    },
    {
      name: "Display",
      value: UserData.displayName,
    },
    {
      name: "Email",
      value: UserData.email,
    },
    {
      name: "Bio",
      value: UserData.Bio,
    },
    {
      name: "Followers",
      value: UserData.Followers.toString(),
    },
    {
      name: "Following",
      value: UserData.Followings.toString(),
    },
  ];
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
        <DataContainer optionMap={DataMap} />
      </div>
    </div>
  );
}

export default SettingDetail;
