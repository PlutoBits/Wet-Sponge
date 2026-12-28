import { auth } from "#/Config/FirebaseConfig";
import { Post, UsePosts } from "#/Config/Functions";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import ProfileImage from "../components/ProfileImage";
import { useUser } from "../components/AccountContext";
import Skeleton from "react-loading-skeleton";
import SetSkeleton from "../components/SetSkeleton";
import PostCard from "../components/Cards/PostCards";
import PostCardSkeleton from "../components/Cards/Skeleton/PostCardSkeleton";

function Cafe() {
  const [ShowPostPanel, SetShowPostPanel] = useState(false);
  const [CapsLock, SetCapsLock] = useState(false);
  const [Spoiler, SetSpoiler] = useState(false);
  const [TextareaValue, SetTextareaValue] = useState("");
  const [TitleValue, SetTitleValue] = useState("");
  const { UserData, loading } = useUser();
  const form = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [FormHeight, SetFormHeight] = useState(300);
  useEffect(() => {
    if (ShowPostPanel && form.current)
      SetFormHeight(form.current.scrollHeight + 55);
  }, [ShowPostPanel, TextareaValue]);

  const sleep = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, ms));
  const { posts, loading: PostLoading } = UsePosts();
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
    } else if (TextareaValue === "") {
      toast.error("In order to post please enter something.", {
        toastId: "EnterSomethingToPost",
      });
      return;
    } else if (TextareaValue.length > 1000) {
      toast.info("The Post must be under 1000 letters.", {
        toastId: "UnderLimit",
      });
      return;
    }
    try {
      await Post(TextareaValue, TitleValue, Spoiler);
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
  const handleText = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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
              <input
                type="text"
                className="PostTitle"
                placeholder="Title"
                onChange={(e) => {
                  SetTitleValue(e.target.value);
                }}
                value={TitleValue}
              />
              <Textarea
                className="PostDescription TextArea"
                placeholder="Share a theory, fan art note, or chapter reaction…"
                onChange={(e) => {
                  handleText(e);
                }}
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
                </span>
                <span className="PostOptionsRight">
                  <p>{TextareaValue.trim().length ?? 0} / 1000</p>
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
                      (HandlePost(), e.preventDefault());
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
            : posts?.map((post) => (
                <PostCard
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
    </>
  );
}

export default Cafe;
