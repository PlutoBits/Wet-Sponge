import { useUser } from "./AccountContext";
import type { UserData } from "../types/Types";
import SetSkeleton from "./SetSkeleton";

function ProfileCard({
  data,
  FollowerOnClick,
  FollowingOnClick,
}: {
  data?: UserData;
  FollowerOnClick: () => void;
  FollowingOnClick: () => void;
}) {
  const { UserData } = useUser();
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
  const isLoading = Data.displayName === "Dowg" || Data.displayName === "Cat";

  return (
    <div className="ProfileCard">
      <div className="ProfileCardRight">
        <div className="Iconback">
          <div className="Icon">
            <UserData.Profile />
          </div>
        </div>
      </div>
      <div className="ProfileCardRight">
        <div className="ProfileCardRightTop">
          <div className="username">
            <SetSkeleton context={isLoading}>{Data.displayName}</SetSkeleton>
          </div>
        </div>
        <div className="ProfileCardRightBottom">
          <p
            className={`Following ${FollowingMuted && "FollowingMuted"}`}
            onClick={openFollowingIfNeeded}
          >
            <SetSkeleton context={isLoading}>
              Following {Data.following == null ? 0 : Data.following}
            </SetSkeleton>
          </p>
          <p
            className={`Follows ${FollowersMuted && "FollowingMuted"}`}
            onClick={openFollowersIfNeeded}
          >
            <SetSkeleton context={isLoading}>
              Followers {Data.followers == null ? 0 : Data.followers}
            </SetSkeleton>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
