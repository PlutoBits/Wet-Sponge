import type { IconType } from "react-icons";
import { Link } from "react-router-dom";
import ProfileImage from "./ProfileImage";

function FollowUserSmallCard({
  username,
  date,
  Profile,
  type = "Following since",
}: {
  username: string;
  date: string;
  Profile: string;
  type?: string;
}) {
  return (
    <div className={`${username} FollowingUser`}>
      <Link className="FollowingUserProfile" to={`/@${username}`}>
        <ProfileImage Profile={Profile ?? "Unknown"} />
      </Link>
      <span className="FollowingUserDatails">
        <p className="FollowUsername">{username}</p>
        <p className="MutedFollowSince">{`${type} ${date}`}</p>
      </span>
    </div>
  );
}

export default FollowUserSmallCard;
