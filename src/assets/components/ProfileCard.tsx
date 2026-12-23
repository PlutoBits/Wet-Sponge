import { useUser } from "./AccountContext";
import type { UserData } from "../types/Types";
import SetSkeleton from "./SetSkeleton";
import ProfileImage from "./ProfileImage";
import Skeleton from "react-loading-skeleton";

function ProfileCard({
  data,
  FollowerOnClick,
  FollowingOnClick,
}: {
  data?: UserData;
  FollowerOnClick: () => void;
  FollowingOnClick: () => void;
}) {
  const { UserData, loading } = useUser();
  const Data = data ? data : UserData;
  const FollowingMuted = Data.following == null || Data.following === 0;
  const openFollowingIfNeeded = () => {
    if (FollowingMuted) return;
    FollowingOnClick();
  };
  const FollowersMuted = Data.followers == null || Data.followers === 0;
  const openFollowersIfNeeded = () => {
    if (FollowersMuted) return;
    FollowerOnClick();
  };

  return (
    <div className="ProfileCard">
      <div className="ProfileCardRight">
        <div className="Iconback">
          <div className="Icon">
            {loading ? (
              <Skeleton
                circle
                height={"7rem"}
                width={"7rem"}
                highlightColor="#333"
              />
            ) : (
              <ProfileImage
                Profile={data ? (Data.Profile ?? "Unknown") : Data.Profile}
              />
            )}
          </div>
        </div>
      </div>
      <div className="ProfileCardRight">
        <div className="ProfileCardRightTop">
          <div className="username">
            <SetSkeleton context={loading}>{Data.displayName}</SetSkeleton>
          </div>
        </div>
        <div className="ProfileCardRightBottom">
          <div className="ProfileCardRightBottomTop">
            <p
              className={`Following ${FollowingMuted && "FollowingMuted"}`}
              onClick={openFollowingIfNeeded}
            >
              <SetSkeleton context={loading} width="5rem">
                Following {Data.following == null ? 0 : Data.following}
              </SetSkeleton>
            </p>
            <p
              className={`Follows ${FollowersMuted && "FollowingMuted"}`}
              onClick={openFollowersIfNeeded}
            >
              <SetSkeleton context={loading} width="5rem">
                Followers {Data.followers == null ? 0 : Data.followers}
              </SetSkeleton>
            </p>
          </div>
          <p
            className={`Following FollowingMuted`}
            onClick={openFollowingIfNeeded}
          >
            <SetSkeleton context={loading} width="10.5rem">
              Member since{" "}
              {Data.createdAt.toDate().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
              , {String(Data.createdAt.toDate().getFullYear()).padStart(4, "0")}
            </SetSkeleton>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
