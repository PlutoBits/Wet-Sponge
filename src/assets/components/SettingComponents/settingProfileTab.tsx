import { Controller, useForm } from "react-hook-form";
import { IoIosArrowBack } from "react-icons/io";
import OptionContainer from "../OptionContainer.tsx";
import { IoIosMenu } from "react-icons/io";
import react from "react";
import * as React from "react";
import { useUser } from "../AccountContext.tsx";
import AccountSettingProfileCard from "./AccountSettingProfileCard.tsx";
import { DisplayNameSchema, UsernameSchema } from "#/Schema.tsx";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { auth } from "#/Config/FirebaseConfig.ts";
import {
  isUsernameTaken,
  UpdateDisplayName,
  UpdateUsername,
} from "#/Config/Functions.tsx";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { FaDisplay } from "react-icons/fa6";

function SettingProfileTab({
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
  const { UserData, SetUserData } = useUser();
  const ProfileOptions = [
    {
      name: "Username",
      action: () => setSiderType("username"),
      type: UserData.username,
      icon: <MdDriveFileRenameOutline />,
    },
    {
      name: "Display Name",
      action: () => setSiderType("displayname"),
      type: UserData.displayName,
      icon: <FaDisplay />,
    },
  ];

  const UsernameForm = useForm<z.infer<typeof UsernameSchema>>({
    resolver: zodResolver(UsernameSchema),
    defaultValues: { Username: "" },
  });
  const DisplayNameForm = useForm<z.infer<typeof DisplayNameSchema>>({
    resolver: zodResolver(DisplayNameSchema),
    defaultValues: { DisplayName: "" },
  });
  const DisplayErrorCentral =
    DisplayNameForm.formState.errors.DisplayName?.message;
  const UsernameErrorCentral = UsernameForm.formState.errors.Username?.message;

  const handleSaveUsername = async (data: { Username: string }) => {
    const user = auth.currentUser;
    if (!user) return;
    if (data.Username.toLocaleLowerCase() === UserData.username) return;
    const name = data.Username.toLowerCase();
    if (await isUsernameTaken(name)) {
      UsernameForm.setError("Username", { message: "Username is taken" });
      return;
    }
    await UpdateUsername(name, user.uid);
    SetUserData((prev) => ({ ...prev, username: name }));
    setSiderType("none");
  };
  const handleSaveDisplayName = async (data: { DisplayName: string }) => {
    const user = auth.currentUser;
    if (data.DisplayName === UserData.displayName) return;
    if (!user) return;
    await UpdateDisplayName(data.DisplayName, user.uid);
    SetUserData((prev) => ({ ...prev, displayName: data.DisplayName }));
    setSiderType("none");
  };

  return (
    <>
      <div className="ProfileContainer">
        <div
          className={`ProfileContainerLeft ${SiderType !== "none" ? "open" : undefined}`}
        >
          <div className="SettingsRightInfo">
            <button onClick={() => setNavBarOpen(!NavBarOpen)}>
              <IoIosMenu />
            </button>
            <span>
              <h1>Profile</h1>
              <p>Manage how you appear to others.</p>
            </span>
          </div>
          <div className="Linee Line"></div>
          <AccountSettingProfileCard
            className={"big"}
            pen={true}
            AccountData={{
              username: UserData.username,
              display: UserData.displayName,
              Bio: UserData.Bio,
            }}
          />
          <OptionContainer OptionMap={ProfileOptions} />
        </div>
        <div
          className={`ProfileContainerRight ${SiderType !== "none" ? "open" : undefined}`}
        >
          <button
            onClick={() => setSiderType("none")}
            className="SiderTypeBack"
          >
            <IoIosArrowBack />
          </button>
          <div className="ChangerContainer">
            <div className="ChangerContainer">
              <h1>
                {SiderType === "username"
                  ? "Change Username"
                  : SiderType === "displayname"
                    ? "Change DisplayName"
                    : SiderType === "Password"
                      ? "Password"
                      : "Unknown"}
              </h1>
              <p>
                {SiderType === "username"
                  ? "Enter Your New Username"
                  : SiderType === "displayname"
                    ? "Change Your New DisplayName"
                    : SiderType === "Password"
                      ? "Change Your Password"
                      : "Unknown"}
              </p>
              {SiderType === "username" && (
                <form onSubmit={UsernameForm.handleSubmit(handleSaveUsername)}>
                  <Controller
                    name="Username"
                    control={UsernameForm.control}
                    render={({ field }) => (
                      <input {...field} placeholder={UserData.username} />
                    )}
                  />
                  <p className={"error"}>{UsernameErrorCentral}</p>
                  <button type="submit">Save</button>
                </form>
              )}
              {SiderType === "displayname" && (
                <form
                  onSubmit={DisplayNameForm.handleSubmit(handleSaveDisplayName)}
                >
                  <Controller
                    name="DisplayName"
                    control={DisplayNameForm.control}
                    render={({ field }) => (
                      <input {...field} placeholder={UserData.displayName} />
                    )}
                  />
                  <p className={"error"}>{DisplayErrorCentral}</p>
                  <button type="submit">Save</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SettingProfileTab;
