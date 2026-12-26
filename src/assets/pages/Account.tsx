import { useEffect, useState } from "react";
import { AccountCardDate } from "../types/Types";
import Popover from "../components/LogPopover";
import { Button } from "@/components/ui/button";
import AccountDataCard from "#/assets/components/Cards/AccountDataCard";
import AccountSettings from "../../assets/components/AccountSettings";
import ProfileCard from "../components/Cards/ProfileCard";
import { useUser } from "../components/AccountContext";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "#/Config/FirebaseConfig.ts";
import { IoSettingsOutline } from "react-icons/io5";
import { LogOut } from "../../Config/Functions";
import SetSkeleton from "../components/SetSkeleton";
import FollowingPopover from "../components/FollowingPopover";
import FollowersPopover from "../components/FollowersPopover";

function Account() {
  const [PopoverOpener, SetPopoverOpener] = useState(false);
  const [SettingPopoverOpener, SetSettingPopoverOpener] = useState(false);
  const { UserData, loading } = useUser();
  const [IsUserLogged, SetUserLogged] = useState(false);
  const [followPopoverOpener, SetFollowPopoverOpener] = useState(false);
  const [followerPopoverOpener, SetFollowerPopoverOpener] = useState(false);

  useEffect(() => {
    const cell = onAuthStateChanged(auth, (user) => {
      SetUserLogged(!!user);
    });
    return cell;
  }, []);
  return (
    <>
      <div className="Account-intro">
        <div className="handing">ACCOUNT</div>
        <div className="title" style={{ paddingBottom: `5px` }}>
          <SetSkeleton context={loading} width={"clamp(2rem, 40%, 10rem)"}>
            {UserData.displayName}
          </SetSkeleton>
        </div>
        <div className="accUsername aboutwebsite" style={{ padding: 0 }}>
          <SetSkeleton
            Type={"@"}
            context={loading}
            width={"clamp(4rem, 50%, 15rem)"}
          >
            {UserData.username}
          </SetSkeleton>
        </div>
        <div className="aboutwebsite">
          <SetSkeleton context={loading} width={"clamp(5rem, 70%, 30rem)"}>
            {UserData.Bio}
          </SetSkeleton>
        </div>
        <div
          className="AboutContainer"
          style={{ paddingBottom: `1px`, margin: `10px 0` }}
        >
          <ProfileCard
            FollowingOnClick={() => SetFollowPopoverOpener(true)}
            FollowerOnClick={() => SetFollowerPopoverOpener(true)}
          ></ProfileCard>
          {AccountCardDate.map((data, key) => {
            return (
              <AccountDataCard
                title={data.name}
                DataMap={data.DataMap}
                key={key}
              />
            );
          })}
        </div>
        {IsUserLogged ? (
          <div className="SignOutArea">
            <Button className="SignInButton" onClick={LogOut}>
              Log Out
            </Button>
            <Button
              className="SettingsBtn"
              onClick={() => SetSettingPopoverOpener(true)}
            >
              <IoSettingsOutline />
            </Button>
          </div>
        ) : (
          <div className="SignOutArea">
            <Button
              className="SignInButton"
              onClick={() => SetPopoverOpener(!PopoverOpener)}
            >
              Sign In
            </Button>
          </div>
        )}
      </div>
      {PopoverOpener && (
        <div className="barrier" onClick={() => SetPopoverOpener(false)} />
      )}
      <Popover
        open={PopoverOpener}
        onClose={() => SetPopoverOpener(false)}
      ></Popover>
      {SettingPopoverOpener && (
        <div
          className="barrier"
          onClick={() => SetSettingPopoverOpener(false)}
        />
      )}
      <AccountSettings
        open={SettingPopoverOpener}
        onClose={() => SetSettingPopoverOpener(false)}
      />
      {followPopoverOpener && (
        <div
          className="barrier"
          onClick={() => SetFollowPopoverOpener(false)}
        />
      )}
      <FollowingPopover
        TargetUid={auth.currentUser?.uid ? auth.currentUser.uid : ""}
        open={followPopoverOpener}
        onClose={() => SetFollowPopoverOpener(false)}
      />
      {followerPopoverOpener && (
        <div
          className="barrier"
          onClick={() => SetFollowerPopoverOpener(false)}
        />
      )}
      <FollowersPopover
        TargetUid={auth.currentUser?.uid ? auth.currentUser.uid : ""}
        open={followerPopoverOpener}
        onClose={() => SetFollowerPopoverOpener(false)}
      />
    </>
  );
}

export default Account;
