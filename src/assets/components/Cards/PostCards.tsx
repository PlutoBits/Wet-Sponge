import {
  fetchUsersVoteValue,
  Vote,
  unVote,
  DeletePost,
  EditPost,
} from "#/Config/Functions";
import type { Timestamp } from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { MdOutlineModeEditOutline } from "react-icons/md";
import { FaRegCopy } from "react-icons/fa6";
import { BsThreeDotsVertical } from "react-icons/bs";
import { auth } from "#/Config/FirebaseConfig";
import { toast } from "react-toastify";
import Loader from "../Loader";
import { MdDeleteOutline } from "react-icons/md";
import {
  RiArrowDropDownLine,
  RiArrowDropUpLine,
  RiArrowDropDownFill,
  RiArrowDropUpFill,
} from "react-icons/ri";
import { MdOutlineHowToVote } from "react-icons/md";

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
  i,
}: {
  i: number;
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
  const [isDeleting, SetDeleting] = useState(false);
  const [IsNowSpoiler, SetNowSpoiler] = useState(false);
  const [isInEditMode, turnEditMode] = useState(false);
  const [titleValue, setTitleValue] = useState("");
  const [BodyValue, setBodyValue] = useState("");
  const [CapsLock, SetCapsLock] = useState(false);
  const PostThreeDotMenu = useRef<HTMLDivElement>(null);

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
  useEffect(() => {
    setTitleValue(title);
    setBodyValue(body);
    SetNowSpoiler(spoiler);
  }, []);

  const vote = async (type: string) => {
    const value = await fetchUsersVoteValue(DocId);
    if (value === -1) {
      if (type === "up") {
        SetIsUpvoted(true);
        SetIsDownvoted(false);
        await Vote(DocId, 1, 2);
      } else if (type === "down") {
        SetIsUpvoted(false);
        SetIsDownvoted(false);
        await unVote(DocId);
      }
    } else if (value === 1) {
      if (type === "down") {
        SetIsUpvoted(false);
        SetIsDownvoted(true);
        await Vote(DocId, -1, -2);
      } else if (type === "up") {
        SetIsUpvoted(false);
        SetIsDownvoted(false);
        await unVote(DocId);
      }
    } else {
      if (type === "up") {
        SetIsUpvoted(true);
        SetIsDownvoted(false);
        await Vote(DocId, 1, 1);
      } else if (type === "down") {
        SetIsUpvoted(false);
        SetIsDownvoted(true);
        await Vote(DocId, -1, -1);
      }
    }
  };
  const deletePost = async () => {
    try {
      SetDeleting(true);
      await DeletePost(DocId);
    } catch (e) {
      console.error("error while deleting post:", DocId, e);
      toast.error("Couldn't delete post. Try again.");
      SetDeleting(false);
    } finally {
      SetDeleting(false);
    }
  };
  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));
  const handleBody = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;

    if (newValue.length <= 1000) {
      if (CapsLock && newValue.length > BodyValue.length) {
        const addedPart = newValue.slice(BodyValue.length).toUpperCase();
        setBodyValue(BodyValue + addedPart);
      } else {
        setBodyValue(newValue);
      }
    } else {
      document.body.classList.add("ScreenShake");
      toast.info("can you only post message under 1000 words.", {
        toastId: "UnderLimit",
      });
      await sleep(300);
      document.body.classList.remove("ScreenShake");
    }
  };
  const handleTitle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    if (newValue.length <= 100) {
      if (CapsLock && newValue.length > titleValue.length) {
        const addedPart = newValue.slice(titleValue.length).toUpperCase();
        setTitleValue(titleValue + addedPart);
      } else {
        setTitleValue(newValue);
      }
    } else {
      document.body.classList.add("ScreenShake");
      toast.info("can you only post message under 100 words.", {
        toastId: "UnderLimit",
      });
      await sleep(300);
      document.body.classList.remove("ScreenShake");
    }
  };
  const SavePost = async () => {
    await EditPost(DocId, BodyValue, titleValue, IsNowSpoiler);
    turnEditMode(false);
  };
  const CloseMenu = () => {
    PostThreeDotMenu.current?.hidePopover();
  };
  return (
    <>
      <div className="PostCards">
        <span className="PostCardsScoreArrows">
          <button onClick={() => vote("up")}>
            {isUpvoted ? (
              <RiArrowDropUpFill className={isUpvoted ? "votedBtn" : ""} />
            ) : (
              <RiArrowDropUpLine className={isUpvoted ? "votedBtn" : ""} />
            )}
          </button>
          {score}
          <button onClick={() => vote("down")}>
            {isDownvoted ? (
              <RiArrowDropDownFill className={isDownvoted ? "votedBtn" : ""} />
            ) : (
              <RiArrowDropDownLine className={isDownvoted ? "votedBtn" : ""} />
            )}
          </button>
        </span>
        <span className="PostCardsContent">
          <div className="Text">
            <p className="PostProfilePart">
              {displayName} • @{Username}{" "}
              {CreatedAt && `• ${TimeAgo(CreatedAt)}`}{" "}
              {isInEditMode ? IsNowSpoiler && "•" : spoiler && "•"}{" "}
              {isInEditMode
                ? IsNowSpoiler && <code>Spoiler</code>
                : spoiler && <code>Spoiler</code>}{" "}
              {edited && "•"} {edited && <code>edited</code>}
            </p>
            {isInEditMode ? (
              <input
                onChange={(e) => handleTitle(e)}
                value={titleValue}
                className="EditTitleInput"
              />
            ) : (
              <h1>{title}</h1>
            )}
            {isInEditMode ? (
              <textarea
                onChange={(e) => handleBody(e)}
                value={BodyValue}
                className="EditBodyInput"
              />
            ) : (
              <p>
                {spoiler ? (
                  <button
                    onClick={() => SetShowBody(true)}
                    className={
                      showBody ? "RevealBtn" : "RevealBtn RevealBtnActive"
                    }
                  >
                    {body}
                  </button>
                ) : (
                  body
                )}
              </p>
            )}
          </div>
          <div className="bottomOptions">
            <span>
              {!isInEditMode && (
                <>
                  <button className="BottomOption">Share</button>
                  <button className="BottomOption">
                    {commentCount} Comments
                  </button>
                </>
              )}
              {isInEditMode && (
                <>
                  <button
                    className={
                      IsNowSpoiler
                        ? "postButton postButtonActive"
                        : "postButton"
                    }
                    onClick={(e) => {
                      (e.preventDefault(), SetNowSpoiler(!IsNowSpoiler));
                    }}
                  >
                    Spoiler
                  </button>
                  <button
                    className={
                      CapsLock ? "postButton postButtonActive" : "postButton"
                    }
                    onClick={(e) => {
                      (e.preventDefault(), SetCapsLock(!CapsLock));
                    }}
                  >
                    Aa
                  </button>
                </>
              )}
            </span>
            <span className="bottomOptionsRight">
              {isInEditMode && (
                <>
                  <button
                    className="PostCancelButton"
                    onClick={() => turnEditMode(false)}
                  >
                    Cancel
                  </button>
                  <button className="PostPostButton" onClick={() => SavePost()}>
                    Save
                  </button>
                </>
              )}
              {!isInEditMode && (
                <button
                  className={"ThreeDotOption"}
                  popoverTarget={`PostThreeDotsMenu_${i}`}
                  style={{ anchorName: `--Menu_${i}` }}
                >
                  <BsThreeDotsVertical />
                </button>
              )}
            </span>
          </div>
        </span>
      </div>

      <div
        className="PostThreeDotsMenu"
        popover="auto"
        id={`PostThreeDotsMenu_${i}`}
        style={{ positionAnchor: `--Menu_${i}` }}
        ref={PostThreeDotMenu}
      >
        <span>
          {CreatorsId === auth.currentUser?.uid && (
            <button onClick={() => (deletePost(), CloseMenu())}>
              {isDeleting ? (
                <Loader />
              ) : (
                <>
                  <MdDeleteOutline />
                  Delete
                </>
              )}
            </button>
          )}
          {CreatorsId === auth.currentUser?.uid && (
            <button onClick={() => (turnEditMode(true), CloseMenu())}>
              <MdOutlineModeEditOutline />
              Edit
            </button>
          )}
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(body);
              toast.info("Message copied.");
              CloseMenu();
            }}
          >
            <FaRegCopy />
            Copy Message
          </button>
          {!isUpvoted && (
            <button
              className={"MenuVoteBtn"}
              onClick={async () => {
                vote("up");
                CloseMenu();
              }}
            >
              <RiArrowDropUpLine />
              Up vote
            </button>
          )}
          {(isUpvoted || isDownvoted) && (
            <button
              onClick={async () => {
                await unVote(DocId);
                SetIsUpvoted(false);
                SetIsDownvoted(false);
                CloseMenu();
              }}
            >
              <MdOutlineHowToVote />
              Unvote
            </button>
          )}
          {!isDownvoted && (
            <button
              className="MenuVoteBtn"
              onClick={async () => {
                vote("down");
                CloseMenu();
              }}
            >
              <RiArrowDropDownLine />
              Down vote
            </button>
          )}
        </span>
      </div>
    </>
  );
}

export default PostCard;
