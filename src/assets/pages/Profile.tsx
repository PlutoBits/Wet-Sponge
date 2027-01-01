import {
  FollowUser,
  isFollowed,
  SearchUserByUsername,
  UnFollowUser,
} from "#/Config/Functions";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import NotFoundPage from "#/assets/pages/NotFoundPage";
import SetSkeleton from "../components/SetSkeleton";
import { AccountCardDate } from "../types/Types";
import AccountDataCard from "../components/Cards/AccountDataCard";
import { auth } from "#/Config/FirebaseConfig";
import ProfileCard from "../components/Cards/ProfileCard";
import FollowingPopover from "../components/FollowingPopover";
import FollowersPopover from "../components/FollowersPopover";
import Loader from "../components/Loader";
import { toast } from "react-toastify";

function Profile() {
  const { username } = useParams();
  const handle = username?.replace(/^@/, "").toLowerCase();
  const [ReceivedUserData, SetReceivedUserData] = useState<any>(null);
  const [isLoading, SetIsLoading] = useState(true);
  const [UserFound, setUserFound] = useState(true);
  const [isUserFollowed, setIsUserFollowed] = useState(false);
  const [ChangeFollowState, setChangeFollowState] = useState(false);
  const [followPopoverOpener, SetFollowPopoverOpener] = useState(false);
  const [followerPopoverOpener, SetFollowerPopoverOpener] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [unfollowLoading, setUnFollowLoading] = useState(false);

  const handleFollow = async () => {
    if (!Uid) {
      toast.error("Couldn't follow. Please try again.");
      return;
    }
    setFollowLoading(true);
    if (!Uid) return;
    try {
      await FollowUser(Uid, ReceivedUserData.uid);
      setChangeFollowState(!ChangeFollowState);
    } catch (error) {
      console.error(error);
      toast.error("Couldn't follow. Please try again.");
    } finally {
      setFollowLoading(false);
    }
  };
  const handleUnFollow = async () => {
    if (!Uid) {
      toast.error("Couldn't unfollow. Please try again.");
      return;
    }
    setUnFollowLoading(true);
    try {
      await UnFollowUser(Uid, ReceivedUserData.uid);
      setChangeFollowState(!ChangeFollowState);
    } catch (error) {
      console.error(error);
      toast.error("Couldn't unfollow. Please try again.");
    } finally {
      setUnFollowLoading(false);
    }
  };

  useEffect(() => {
    if (!handle) return;
    SearchUserByUsername(handle)
      .then((data) => {
        SetReceivedUserData(data);
        if (data == null) {
          setUserFound(false);
        } else {
          setUserFound(true);
        }
      })
      .catch((error) => {
        toast.error("Failed to fetch user's data, please try again later.");
        console.error("Failed to fetch user's data", error);
      })
      .finally(() => {
        SetIsLoading(false);
      });
  }, [handle, ChangeFollowState]);

  const Uid = auth.currentUser?.uid ? auth.currentUser?.uid : null;

  useEffect(() => {
    if (!ReceivedUserData?.uid || !Uid) return;
    isFollowed(Uid, ReceivedUserData.uid).then((v) => setIsUserFollowed(!!v));
  }, [ReceivedUserData, Uid, ChangeFollowState]);

  return (
    <>
      {UserFound ? (
        <div className="Account-intro">
          <div className="handing">ACCOUNT</div>
          <div className="title" style={{ paddingBottom: `5px` }}>
            <SetSkeleton context={isLoading}>
              {ReceivedUserData?.displayName}
            </SetSkeleton>
          </div>
          <div className="accUsername aboutwebsite" style={{ padding: 0 }}>
            <SetSkeleton context={isLoading} Type="@">
              {ReceivedUserData?.username}
            </SetSkeleton>
          </div>
          <div className="aboutwebsite">
            <SetSkeleton context={isLoading}>
              {ReceivedUserData?.Bio}
            </SetSkeleton>
          </div>
          <div
            className="AboutContainer"
            style={{ paddingBottom: `1px`, margin: `10px 0` }}
          >
            <ProfileCard
              data={ReceivedUserData}
              FollowingOnClick={() => SetFollowPopoverOpener(true)}
              FollowerOnClick={() => SetFollowerPopoverOpener(true)}
            />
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
          {Uid !== ReceivedUserData?.uid && (
            <div className="SignOutArea">
              {isUserFollowed ? (
                <button
                  className="SignInButton"
                  disabled={unfollowLoading}
                  onClick={handleUnFollow}
                >
                  {unfollowLoading ? <Loader /> : "Unfollow"}
                </button>
              ) : (
                <button
                  className="SignInButton"
                  onClick={handleFollow}
                  disabled={followLoading}
                >
                  {followLoading ? <Loader /> : "Follow"}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <NotFoundPage
          message={
            "No Spongie with that @username — check the spelling and try again."
          }
          type={"USERNAME"}
        />
      )}
      {followPopoverOpener && (
        <div
          className="barrier"
          onClick={() => SetFollowPopoverOpener(false)}
        />
      )}
      <FollowingPopover
        TargetUid={ReceivedUserData?.uid ?? ""}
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
        TargetUid={ReceivedUserData?.uid ?? ""}
        open={followerPopoverOpener}
        onClose={() => SetFollowerPopoverOpener(false)}
      />
    </>
  );
}

export default Profile;
