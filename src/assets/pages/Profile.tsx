import {
  FollowUser,
  isFollowed,
  SearchUserByUsername,
  UnFollowUser,
} from "#/Config/Functions";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { NotFoundPage } from "#/assets/pages/path";
import SetSkeleton from "../components/SetSkeleton";
import { AccountCardDate } from "../types/Types";
import AccountDataCard from "../components/AccountDataCard";
import { auth } from "#/Config/FirebaseConfig";
import ProfileCard from "../components/ProfileCard";

function Profile() {
  const { username } = useParams();
  const handle = username?.replace(/^@/, "").toLowerCase();
  const [ReceivedUserData, SetReceivedUserData] = useState<any>(null);
  const [isLoading, SetIsLoading] = useState(true);
  const [UserFound, setUserFound] = useState(true);
  const [isUserFollowed, setIsUserFollowed] = useState(false);
  const [ChangeFollowState, setChangeFollowState] = useState(false);

  useEffect(() => {
    if (!handle) return;
    SearchUserByUsername(handle).then((data) => {
      SetReceivedUserData(data);
      if (data == null) {
        setUserFound(false);
      } else {
        setUserFound(true);
      }
      SetIsLoading(false);
    });
  }, [handle, ChangeFollowState]);

  const Uid = auth.currentUser?.uid ? auth.currentUser?.uid : "";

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
            <SetSkeleton
              Text={ReceivedUserData?.displayName}
              context={isLoading}
            />
          </div>
          <div className="accUsername aboutwebsite" style={{ padding: 0 }}>
            <SetSkeleton
              Text={ReceivedUserData?.username}
              context={isLoading}
              Type="@"
            />
          </div>
          <div className="aboutwebsite">
            <SetSkeleton Text={ReceivedUserData?.Bio} context={isLoading} />
          </div>
          <div
            className="AboutContainer"
            style={{ paddingBottom: `1px`, margin: `10px 0` }}
          >
            <ProfileCard data={ReceivedUserData} />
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
                  onClick={() =>
                    UnFollowUser(Uid, ReceivedUserData.uid).then(() =>
                      setChangeFollowState(!ChangeFollowState),
                    )
                  }
                >
                  Unfollow
                </button>
              ) : (
                <button
                  className="SignInButton"
                  onClick={() =>
                    FollowUser(Uid, ReceivedUserData.uid).then(() =>
                      setChangeFollowState(!ChangeFollowState),
                    )
                  }
                >
                  Follow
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
    </>
  );
}

export default Profile;
