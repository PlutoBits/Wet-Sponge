import { useUser } from "./AccountContext";
import type { UserData } from "../types/Types";

function ProfileCard({ data }: { data?: UserData }) {
  const { UserData } = useUser();
  const Data = data ? data : UserData;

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
          <div className="username">{Data.displayName}</div>
        </div>
        <div className="ProfileCardRightBottom">
          <p className="Following">
            Following {Data.followings == null ? 0 : Data.followings}
          </p>
          <p className="Follows">
            Followers {Data.followers == null ? 0 : Data.followers}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
