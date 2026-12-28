import { fetchIsVoted, Vote } from "#/Config/Functions";
import type { Timestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FaCaretUp, FaCaretDown } from "react-icons/fa";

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
}) {
  const [showBody, SetShowBody] = useState(false);
  const [isUpvoted, SetIsUpvoted] = useState(false);
  const [isDownvoted, SetIsDownvoted] = useState(false);
  useEffect(() => {
    (async () => {
      const vote = await fetchIsVoted(DocId);
      if (vote === "up") {
        SetIsUpvoted(true);
      } else if (vote == "down") {
        SetIsDownvoted(true);
      }
    })();
  }, [DocId]);
  const vote = async (type: string) => {
    if (type === "up") {
      Vote(DocId, 1, isDownvoted ? 2 : 1);
    } else {
      Vote(DocId, -1, isUpvoted ? -2 : -1);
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
              showBody ? (
                body
              ) : (
                <button onClick={() => SetShowBody(true)}>Reveal Body</button>
              )
            ) : (
              body
            )}
          </p>
        </div>
      </span>
    </div>
  );
}

export default PostCard;
