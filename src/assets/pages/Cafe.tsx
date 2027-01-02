import { useEffect, useRef, useState } from "react";
import { Post, UsePosts } from "#/Config/Functions";
import { auth } from "#/Config/FirebaseConfig";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "react-toastify";
import { useUser } from "../components/AccountContext";
import ProfileImage from "../components/ProfileImage";
import Skeleton from "react-loading-skeleton";
import SetSkeleton from "../components/SetSkeleton";
import PostCard from "../components/Cards/PostCards";
import PostCardSkeleton from "../components/Cards/Skeleton/PostCardSkeleton";
import GifPicker from "../components/GifPicker";

function Cafe() {
  const [ShowPostPanel, SetShowPostPanel] = useState(false);
  const [CapsLock, SetCapsLock] = useState(false);
  const [Spoiler, SetSpoiler] = useState(false);
  const [Gif, SetGif] = useState(false);
  const [TextareaValue, SetTextareaValue] = useState("");
  const [TitleValue, SetTitleValue] = useState("");
  const [FormHeight, SetFormHeight] = useState(300);
  const [TitleFocused, turnTitleFocused] = useState(false);
  const [BodyFocused, turnBodyFocused] = useState(false);
  const [SelectedGifUrl, SetSelectedGifUrl] = useState("");
  const [SelectedGifId, SetSelectedGifId] = useState(0);
  const [SelectedGifLoad, SetSelectedGifLoad] = useState(false);

  const { UserData, loading } = useUser();
  const { posts, loading: PostLoading } = UsePosts();

  const form = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const attachmentImg = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (ShowPostPanel && form.current)
      SetFormHeight(form.current.scrollHeight + 55);
  }, [ShowPostPanel, TextareaValue, SelectedGifLoad]);

  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));
  const HandlePost = async () => {
    const user = auth.currentUser;
    if (!user?.uid) {
      toast.error("Something broke on our side. Try refreshing.", {
        toastId: "Somethingbroke",
      });
      return;
    } else if (!user?.emailVerified) {
      toast.info("In order to post you will need to Verify Your email.", {
        toastId: "VerifyEmail",
      });
      return;
    } else if (TitleValue.length > 100) {
      toast.info("The Post Title must be under 1000 letters.", {
        toastId: "UnderLimit",
      });
      return;
    } else if (TextareaValue.length > 1000) {
      toast.info("The Post Body must be under 1000 letters.", {
        toastId: "UnderLimit",
      });
      return;
    } else if (
      TitleValue === "" &&
      TextareaValue === "" &&
      SelectedGifUrl === ""
    ) {
      toast.info("The Post must Have some content to be posted.", {
        toastId: "SomeContent",
      });
      return;
    }
    try {
      await Post({
        title: TitleValue,
        body: TextareaValue,
        spoiler: Spoiler,
        attachmentId: SelectedGifId,
        attachmentUrl: SelectedGifUrl,
      });
      SetTextareaValue("");
      SetTitleValue("");
      SetCapsLock(false);
      SetSpoiler(false);
      toast.success("Your post has been Posted.");
    } catch (e) {
      console.log(e);
      toast.error(
        "Something broke on our side while posting please try again later.",
        { toastId: "Somethingbroke" },
      );
    }
  };
  const handleBody = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;

    if (newValue.length <= 1000) {
      if (CapsLock && newValue.length > TextareaValue.length) {
        const addedPart = newValue.slice(TextareaValue.length).toUpperCase();
        SetTextareaValue(TextareaValue + addedPart);
      } else {
        SetTextareaValue(newValue);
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
      if (CapsLock && newValue.length > TitleValue.length) {
        const addedPart = newValue.slice(TitleValue.length).toUpperCase();
        SetTitleValue(TitleValue + addedPart);
      } else {
        SetTitleValue(newValue);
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
  const OpenPostComposerOnNeed = () => {
    const user = auth.currentUser;
    if (user == null) {
      toast.info("you must login before posting.");
      return;
    } else if (!user.emailVerified) {
      toast.info("In order to post you will need to Verify Your email.");
      return;
    } else {
      SetShowPostPanel(!ShowPostPanel);
    }
  };
  return (
    <>
      <div className="intro">
        <div className="handing">CAFE</div>
        <div className="title">
          Fan art, theories, chapter talk, and studio chatter.
        </div>
        <div className="aboutwebsite">
          Create posts and react to the Wet Sponge signal.
        </div>
        <div
          className={"postArea"}
          style={{
            height: ShowPostPanel ? `${FormHeight}px` : "45px",
          }}
        >
          <button
            className="PostButton"
            onClick={() => OpenPostComposerOnNeed()}
          >
            {loading ? (
              <Skeleton
                circle
                width="31px"
                height="31px"
                highlightColor="#333"
              />
            ) : (
              <ProfileImage />
            )}
            <p>Create a post…</p>
          </button>
          <form
            ref={form}
            className={ShowPostPanel ? "PostForm PostFormActive" : "PostForm"}
            style={
              {
                "--height": `-${FormHeight ?? 272}px`,
              } as React.CSSProperties
            }
          >
            <div className="ProfileSide">
              {loading ? (
                <Skeleton
                  circle
                  width="40px"
                  height="40px"
                  highlightColor="#333"
                />
              ) : (
                <ProfileImage />
              )}
              <span className="UserMata">
                <h1>
                  <SetSkeleton context={loading} width="8rem">
                    {UserData.displayName}
                  </SetSkeleton>
                </h1>
                <p>
                  <SetSkeleton context={loading} width="5rem">
                    @{UserData.username} • posting to cafe
                  </SetSkeleton>
                </p>
              </span>
            </div>
            <div className="PostFormSide">
              {SelectedGifUrl !== "" && (
                <div className="attachment">
                  <img
                    src={SelectedGifUrl}
                    onLoad={() => SetSelectedGifLoad(true)}
                    style={{
                      maxHeight: "200px",
                      borderRadius: "6px",
                      border: "1px solid var(--border)",
                    }}
                    ref={attachmentImg}
                  />
                </div>
              )}
              <input
                type="text"
                className="PostTitle"
                placeholder="Title"
                onChange={(e) => {
                  handleTitle(e);
                }}
                value={TitleValue}
                onFocus={() => turnTitleFocused(true)}
                onBlur={() => turnTitleFocused(false)}
              />
              <Textarea
                className="PostDescription TextArea"
                placeholder="Share a theory, fan art note, or chapter reaction…"
                onChange={(e) => {
                  handleBody(e);
                }}
                onFocus={() => turnBodyFocused(true)}
                onBlur={() => turnBodyFocused(false)}
                value={TextareaValue}
                ref={textareaRef}
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.style.height = "auto";
                  el.style.height = `${Math.min(el.scrollHeight, 300)}px`;
                }}
              />
              <div className="PostOptions">
                <span className="PostOptionsLeft">
                  <span>
                    <button
                      className={
                        CapsLock
                          ? "CapsLockButton PostOptionActive"
                          : "CapsLockButton"
                      }
                      onClick={(e) => {
                        (e.preventDefault(),
                          SetCapsLock(!CapsLock),
                          textareaRef?.current?.focus());
                      }}
                    >
                      Aa
                    </button>
                    <button
                      className={
                        Spoiler
                          ? "CapsLockButton PostOptionActive"
                          : "CapsLockButton"
                      }
                      onClick={(e) => {
                        (e.preventDefault(),
                          SetSpoiler(!Spoiler),
                          textareaRef?.current?.focus());
                      }}
                    >
                      Spoiler
                    </button>
                    <button
                      className={
                        Gif
                          ? "GifButton CapsLockButton PostOptionActive"
                          : "CapsLockButton GifButton"
                      }
                      style={{ anchorName: "--GifMenu" }}
                      popoverTarget="GifPickMenu"
                      type="button"
                    >
                      Gif
                    </button>
                  </span>
                </span>
                <span className="PostOptionsRight">
                  {TitleFocused && !BodyFocused ? (
                    <p>{TitleValue.trim().length ?? 0} / 100</p>
                  ) : (
                    BodyFocused
                  )}
                  {BodyFocused && !TitleFocused ? (
                    <p>{TextareaValue.trim().length ?? 0} / 1000</p>
                  ) : (
                    BodyFocused
                  )}
                  <button
                    className="PostCancelButton"
                    onClick={(e) => {
                      (e.preventDefault(), SetShowPostPanel(false));
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className="PostPostButton"
                    onClick={(e) => {
                      (e.preventDefault(), HandlePost());
                    }}
                  >
                    Post
                  </button>
                </span>
              </div>
            </div>
          </form>
        </div>
        <div className="PostsArea">
          {PostLoading
            ? Array.from({ length: 5 }).map((_, i) => (
                <PostCardSkeleton key={i} />
              ))
            : posts?.map((post, i) => (
                <PostCard
                  attachmentId={post.attachmentId ?? 0}
                  attachmentUrl={post.attachmentUrl ?? ""}
                  i={i}
                  CreatedAt={post.createdAt}
                  spoiler={post.spoiler}
                  Username={post.user.username}
                  displayName={post.user.displayName}
                  body={post.body}
                  title={post.title}
                  key={post.id}
                  score={post.score}
                  edited={post.edited}
                  DocId={post.id}
                  commentCount={post.commentCount}
                  CreatorsId={post.uid}
                />
              ))}
        </div>
      </div>

      <GifPicker
        Gif={Gif}
        SetSelectedGifId={SetSelectedGifId}
        SetSelectedGifUrl={SetSelectedGifUrl}
        SelectedGifId={SelectedGifId}
        SelectedGifUrl={SelectedGifUrl}
        SetGif={SetGif}
        anchor="--GifMenu"
        onGifClick={() => SetSelectedGifLoad(false)}
      />
    </>
  );
}

export default Cafe;
