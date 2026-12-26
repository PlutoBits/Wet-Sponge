import { useState } from "react";
import ProfileImage from "../ProfileImage";
import { BiLike, BiDislike, BiSolidDislike, BiSolidLike } from "react-icons/bi";

function PostCard({
  text,
  ProfileKind,
  onLike,
  onDislike,
}: {
  text: string;
  ProfileKind?: string;
  onLike?: () => void;
  onDislike?: () => void;
}) {
  const [liked, setLiked] = useState(false);
  const [disliked, SetDisliked] = useState(false);
  return (
    <div className="PostCards">
      <span className="PostCardsContent">
        <div className="PostUserIcon">
          <ProfileImage Profile={ProfileKind} />
        </div>
        <div className="Text">
          <p className="PostProfilePart">@Profile 23/22/22</p>
          <p>{text}</p>
        </div>
      </span>
      <span className="PostCardsOptions">
        <span>
          <button onClick={() => setLiked(!liked)}>
            {liked ? <BiSolidLike /> : <BiLike />}
          </button>
          <p>200</p>
        </span>
        <span>
          <button onClick={() => SetDisliked(!disliked)}>
            {disliked ? <BiSolidDislike /> : <BiDislike />}
          </button>
          <p>200</p>
        </span>
      </span>
    </div>
  );
}

export default PostCard;
