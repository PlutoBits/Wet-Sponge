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
import GifPicker from "../GifPicker";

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
  attachmentUrl,
  attachmentId,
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
  attachmentId: number;
  attachmentUrl: string;
}) {
  const [showBody, SetShowBody] = useState(false);
  const [isUpvoted, SetIsUpvoted] = useState(false);
  const [isDownvoted, SetIsDownvoted] = useState(false);
  const [isDeleting, SetDeleting] = useState(false);
  const [isVoting, SetVoting] = useState(false);
  const [IsNowSpoiler, SetNowSpoiler] = useState(false);
  const [isInEditMode, turnEditMode] = useState(false);
  const [titleValue, setTitleValue] = useState("");
  const [BodyValue, setBodyValue] = useState("");
  const [CapsLock, SetCapsLock] = useState(false);
  const PostThreeDotMenu = useRef<HTMLDivElement>(null);
  const [SelectedGifUrl, SetSelectedGifUrl] = useState("");
  const [SelectedGifId, SetSelectedGifId] = useState(0);
  const [Gif, SetGif] = useState(false);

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
    SetSelectedGifUrl(attachmentUrl);
    SetSelectedGifId(attachmentId);
  }, []);

  const vote = async (type: string) => {
    const value = await fetchUsersVoteValue(DocId);
    if (value === -1) {
      if (type === "up") {
        try {
          SetVoting(true);
          SetIsUpvoted(true);
          SetIsDownvoted(false);
          await Vote(DocId, 1, 2);
        } catch (e) {
          console.error("there was a error while vote.", e);
          toast.error("there was a error while vote.");
        } finally {
          SetVoting(false);
        }
      } else if (type === "down") {
        try {
          SetVoting(true);
          SetIsUpvoted(false);
          SetIsDownvoted(false);
          await unVote(DocId);
        } catch (e) {
          console.error("there was a error while vote.", e);
          toast.error("there was a error while vote.");
        } finally {
          SetVoting(false);
        }
      }
    } else if (value === 1) {
      if (type === "down") {
        try {
          SetVoting(true);
          SetIsUpvoted(false);
          SetIsDownvoted(true);
          await Vote(DocId, -1, -2);
        } catch (e) {
          console.error("there was a error while vote.", e);
          toast.error("there was a error while vote.");
        } finally {
          SetVoting(false);
        }
      } else if (type === "up") {
        try {
          SetVoting(true);
          SetIsUpvoted(false);
          SetIsDownvoted(false);
          await unVote(DocId);
        } catch (e) {
          console.error("there was a error while vote.", e);
          toast.error("there was a error while vote.");
        } finally {
          SetVoting(false);
        }
      }
    } else {
      if (type === "up") {
        try {
          SetVoting(true);
          SetIsUpvoted(true);
          SetIsDownvoted(false);
          await Vote(DocId, 1, 1);
        } catch (e) {
          console.error("there was a error while vote.", e);
          toast.error("there was a error while vote.");
        } finally {
          SetVoting(false);
        }
      } else if (type === "down") {
        try {
          SetVoting(true);
          SetIsDownvoted(true);
          SetIsUpvoted(false);
          await Vote(DocId, -1, -1);
        } catch (e) {
          console.error("there was a error while vote.", e);
          toast.error("there was a error while vote.");
        } finally {
          SetVoting(false);
        }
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
    await EditPost({
      PostId: DocId,
      body: BodyValue,
      title: titleValue,
      spoiler: IsNowSpoiler,
      attachmentUrl: SelectedGifUrl,
      attachmentId: SelectedGifId,
    });
    turnEditMode(false);
  };
  const CloseMenu = () => {
    PostThreeDotMenu.current?.hidePopover();
  };
  return (
    <>
      <div className="PostCards">
        <span className="PostCardsScoreArrows">
          <button onClick={() => vote("up")} disabled={isVoting}>
            {isUpvoted ? (
              <RiArrowDropUpFill className={isUpvoted ? "votedBtn" : ""} />
            ) : (
              <RiArrowDropUpLine className={isUpvoted ? "votedBtn" : ""} />
            )}
          </button>
          {isVoting ? (
            <div className="LoaderOuter">
              <div className="Loader" />
            </div>
          ) : (
            <p className="LoaderOuter">{score ?? 0}</p>
          )}
          <button onClick={() => vote("down")} disabled={isVoting}>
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
            <div className="attachment">
              <img
                src={SelectedGifUrl}
                style={{
                  maxHeight: "200px",
                  borderRadius: "6px",
                  border: "1px solid var(--border)",
                  marginBottom: `${attachmentUrl ? "5px" : ""}`,
                }}
              />
            </div>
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
                  <button
                    className={
                      Gif ? "postButton postButtonActive" : "postButton"
                    }
                    style={{ anchorName: "--GifMenuOnPost" }}
                    popoverTarget={`GifPickMenu_${i}`}
                    type="button"
                  >
                    Gif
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
            <button onClick={() => (CloseMenu(), turnEditMode(true))}>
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

      <GifPicker
        Gif={Gif}
        SetSelectedGifId={SetSelectedGifId}
        SetSelectedGifUrl={SetSelectedGifUrl}
        SelectedGifId={SelectedGifId}
        SelectedGifUrl={SelectedGifUrl}
        SetGif={SetGif}
        anchor="--GifMenuOnPost"
        id={`GifPickMenu_${i}`}
      />
    </>
  );
}

export default PostCard;
