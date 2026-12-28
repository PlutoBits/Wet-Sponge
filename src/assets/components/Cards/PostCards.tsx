import { fetchUsersVoteValue, Vote } from "#/Config/Functions";
import type { Timestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FaCaretUp, FaCaretDown } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import { User } from "lucide-react";
import { auth } from "#/Config/FirebaseConfig";

export const TimeAgo = (createdAt?: Timestamp) => {
  if (!createdAt) return "now";
  const mins = Math.floor((Date.now() - createdAt.toMillis()) / 60000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m ago`;
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`;
  if (mins < 43200) return `${Math.floor(mins / 1440)}d ago`;
  return createdAt.toDate().toLocaleDateString();
};

function PostCard({
  body,
  displayName,
  Username,
  CreatedAt,
  spoiler,
  score,
  title,
  edited,
  DocId,
  commentCount,
  CreatorsId,
}: {
  DocId: string;
  spoiler: boolean;
  CreatedAt?: Timestamp;
  displayName: string;
  Username: string;
  body: string;
  score: number;
  title: string;
  edited: boolean;
  commentCount: number;
  CreatorsId: string;
}) {
  const [showBody, SetShowBody] = useState(false);
  const [isUpvoted, SetIsUpvoted] = useState(false);
  const [isDownvoted, SetIsDownvoted] = useState(false);
  useEffect(() => {
    (async () => {
      const value = await fetchUsersVoteValue(DocId);
      if (value === -1) {
        SetIsDownvoted(true);
      } else if (value === 1) {
        SetIsUpvoted(true);
      }
    })();
  }, [DocId]);
  const vote = async (type: string) => {
    const value = await fetchUsersVoteValue(DocId);
    if (value === -1) {
      if (type === "up") {
        await Vote(DocId, 1, 2);
        SetIsUpvoted(true);
        SetIsDownvoted(false);
      }
    } else if (value === 1) {
      if (type === "down") {
        await Vote(DocId, -1, -2);
        SetIsUpvoted(false);
        SetIsDownvoted(true);
      }
    } else {
      if (type === "up") {
        await Vote(DocId, 1, 1);
        SetIsUpvoted(true);
        SetIsDownvoted(false);
      } else if (type === "down") {
        await Vote(DocId, -1, -1);
        SetIsUpvoted(false);
        SetIsDownvoted(true);
      }
    }
  };
  return (
    <div className="PostCards">
      <span className="PostCardsScoreArrows">
        <button onClick={() => vote("up")}>
          <FaCaretUp className={isUpvoted ? "votedBtn" : ""} />
        </button>
        {score}
        <button onClick={() => vote("down")}>
          <FaCaretDown className={isDownvoted ? "votedBtn" : ""} />
        </button>
      </span>
      <span className="PostCardsContent">
        <div className="Text">
          <p className="PostProfilePart">
            {displayName} • @{Username} {CreatedAt && `• ${TimeAgo(CreatedAt)}`}{" "}
            {spoiler && "•"} {spoiler && <code>Spoiler</code>} {edited && "•"}{" "}
            {edited && <code>edited</code>}
          </p>
          <h1>{title}</h1>
          <p>
            {spoiler ? (
              <button
                onClick={() => SetShowBody(true)}
                className={showBody ? "RevealBtn" : "RevealBtn RevealBtnActive"}
              >
                {body}
              </button>
            ) : (
              body
            )}
          </p>
        </div>
        <div className="bottomOptions">
          <span>
            <button className="BottomOption">Share</button>
            <button className="BottomOption">{commentCount} Comments</button>
          </span>
          {CreatorsId === auth.currentUser?.uid && (
            <button className="ThreeDotOption">
              <BsThreeDotsVertical />
            </button>
          )}
        </div>
      </span>
    </div>
  );
}

export default PostCard;
