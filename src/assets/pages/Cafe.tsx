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
import { RxCross2 } from "react-icons/rx";
import { _ZodString } from "zod";

type KlipyGif = {
  id: number;
  slug: string;
  title: string;
  file: {
    hd: { gif: { url: string; width: number; height: number } };
    md: { gif: { url: string } };
    sm: { gif: { url: string } };
    xs: { gif: { url: string } };
  };
};
type KlipyResponse = {
  result: boolean;
  data: {
    data: KlipyGif[];
    current_page: number;
    per_page: number;
    has_next: boolean;
  };
};

function GifImg({ src, onClick }: { src: string; onClick: () => void }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <Skeleton height={140} />}
      <img
        src={src}
        onLoad={() => setLoaded(true)}
        onClick={onClick}
        style={{ display: loaded ? "block" : "none" }}
      />
    </>
  );
}

function Cafe() {
  const [ShowPostPanel, SetShowPostPanel] = useState(false);
  const [CapsLock, SetCapsLock] = useState(false);
  const [Spoiler, SetSpoiler] = useState(false);
  const [Gif, SetGif] = useState(false);
  const [TextareaValue, SetTextareaValue] = useState("");
  const [TitleValue, SetTitleValue] = useState("");
  const [FormHeight, SetFormHeight] = useState(300);
  const [CurrentOption, SetCurrentOption] = useState("gifs");
  const [CurrentMainOption, SetMainSearchValue] = useState("");
  const [offsetLeft, setOffsetLeft] = useState(0);
  const [offsetTop, SetOffsetTop] = useState(0);
  const [SearchValue, SetSearchValue] = useState("");
  const [TitleFocused, turnTitleFocused] = useState(false);
  const [BodyFocused, turnBodyFocused] = useState(false);
  const [GifData, SetGifData] = useState<any[]>([]);
  const [SelectedGif, SetSelectedGif] = useState("");
  const [GifLoading, SetGifLoading] = useState(false);

  const { UserData, loading } = useUser();
  const { posts, loading: PostLoading } = UsePosts();

  const TabRef = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const GifButtonRef = useRef<HTMLButtonElement>(null);
  const EmoButtonRef = useRef<HTMLButtonElement>(null);
  const StickersButtonRef = useRef<HTMLButtonElement>(null);
  const GIFsSearchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (CurrentOption === "gifs") {
      SetOffsetTop(GifButtonRef.current?.offsetTop ?? 0);
      setOffsetLeft(GifButtonRef.current?.offsetLeft ?? 0);
      SetMainSearchValue("gifs");
    } else if (CurrentOption === "emoji") {
      SetOffsetTop(EmoButtonRef.current?.offsetTop ?? 0);
      setOffsetLeft(EmoButtonRef.current?.offsetLeft ?? 0);
      SetMainSearchValue("emoji");
    } else if (CurrentOption === "stickers") {
      SetOffsetTop(StickersButtonRef.current?.offsetTop ?? 0);
      setOffsetLeft(StickersButtonRef.current?.offsetLeft ?? 0);
      SetMainSearchValue("stickers");
    } else if (CurrentOption === "search") {
      SetOffsetTop(
        GIFsSearchRef.current?.offsetTop
          ? GIFsSearchRef.current?.offsetTop - 2
          : 0,
      );
      setOffsetLeft(GIFsSearchRef.current?.offsetLeft ?? 0);
    }
  }, [CurrentOption, Gif]);
  useEffect(() => {
    if (ShowPostPanel && form.current)
      SetFormHeight(form.current.scrollHeight + 55);
  }, [ShowPostPanel, TextareaValue]);
  useEffect(() => {
    console.log(SelectedGif);
  }, [SelectedGif]);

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
  useEffect(() => {
    (async () => {
      const key = import.meta.env.VITE_KLIPY_API;
      if (CurrentMainOption === "gifs") {
        try {
          SetGifLoading(true);
          const res = await fetch(
            `https://api.klipy.com/api/v1/${key}/gifs/search?q=${SearchValue}&per_page=50`,
          );
          const data: KlipyResponse = await res.json();
          SetGifData(data.data.data);
        } catch (e) {
          console.error("error fetching gifs", e);
          toast.error(
            "something went wrong while loading gifs, try again later",
          );
        } finally {
          SetGifLoading(false);
        }
      } else if (CurrentMainOption === "stickers") {
        try {
          SetGifLoading(true);
          const res = await fetch(
            `https://api.klipy.com/api/v1/${key}/stickers/search?q=${SearchValue}&per_page=50`,
          );
          const data: KlipyResponse = await res.json();
          SetGifData(data.data.data);
        } catch (e) {
          console.error("error fetching Stickers", e);
          toast.error(
            "something went wrong while loading gifs, try again later",
          );
        } finally {
          SetGifLoading(false);
        }
      }
    })();
  }, [SearchValue, CurrentMainOption]);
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

      <div
        className="GifPickMenu"
        id="GifPickMenu"
        popover="auto"
        onToggle={(e) => {
          if (e.currentTarget.matches(":popover-open")) SetGif(true);
          else SetGif(false);
        }}
      >
        <div className="GifPickMenuInner">
          <div className="GifPickNav">
            <div
              className={
                CurrentOption === "search"
                  ? "GifContentSilder GIFsSearchActive"
                  : "GifContentSilder"
              }
              ref={TabRef}
              style={{ left: offsetLeft, top: offsetTop }}
            />
            <span className="GifPickNavOptions">
              <button
                onClick={() => SetCurrentOption("gifs")}
                ref={GifButtonRef}
              >
                GIFs
              </button>
              <button
                onClick={() => SetCurrentOption("emoji")}
                ref={EmoButtonRef}
              >
                Emoji
              </button>
              <button
                onClick={() => SetCurrentOption("stickers")}
                ref={StickersButtonRef}
              >
                Stickers
              </button>
            </span>
            <div className="SearchSpan">
              <input
                ref={GIFsSearchRef}
                placeholder={`Search for ${CurrentMainOption}.`}
                className={
                  CurrentOption === "search"
                    ? "GIFsSearchActive GIFsSearch"
                    : "GIFsSearch"
                }
                onClick={() => SetCurrentOption("search")}
                value={SearchValue}
                onChange={(e) => SetSearchValue(e.target.value)}
              />
              <button
                onClick={() => SetSearchValue("")}
                type="button"
                aria-hidden
              >
                <RxCross2 />
              </button>
            </div>
          </div>
          <div className="GifContent">
            <div className="GifGrid">
              <div className="GifCols">
                {GifLoading
                  ? [0, 1].map((c) => (
                      <div className="GifCol" key={c}>
                        {Array.from({ length: 25 }).map((_, i) => (
                          <Skeleton
                            key={i}
                            height={100 + Math.random() * 100}
                            width={"100%"}
                          />
                        ))}
                      </div>
                    ))
                  : [0, 1].map((c) => (
                      <div className="GifCol" key={c}>
                        {GifData.filter((_, i) => i % 2 === c).map((g) => (
                          <GifImg
                            key={g.id}
                            src={g.file.sm.gif.url}
                            onClick={() => SetSelectedGif(g.file.hd.gif.url)}
                          />
                        ))}
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cafe;
