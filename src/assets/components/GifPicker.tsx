import { useEffect, useRef, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-toastify";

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

function GifPicker({
  SetGif,
  Gif,
  SelectedGifUrl,
  SetSelectedGifUrl,
  SelectedGifId,
  SetSelectedGifId,
  anchor,
  onGifClick,
  id,
}: {
  SelectedGifId: number;
  SetSelectedGifId: React.Dispatch<React.SetStateAction<number>>;
  SetSelectedGifUrl: React.Dispatch<React.SetStateAction<string>>;
  SelectedGifUrl: string;
  SetGif: React.Dispatch<React.SetStateAction<boolean>>;
  Gif: boolean;
  anchor: string;
  onGifClick?: () => void;
  id?: string;
}) {
  const [CurrentOption, SetCurrentOption] = useState("gifs");
  const [CurrentMainOption, SetMainSearchValue] = useState("");
  const [offsetLeft, setOffsetLeft] = useState(0);
  const [offsetTop, SetOffsetTop] = useState(0);
  const [SearchValue, SetSearchValue] = useState("");
  const [GifData, SetGifData] = useState<any[]>([]);
  const [GifLoading, SetGifLoading] = useState(false);

  const GifButtonRef = useRef<HTMLButtonElement>(null);
  const StickersButtonRef = useRef<HTMLButtonElement>(null);
  const GIFsSearchRef = useRef<HTMLInputElement>(null);
  const GifPickerRef = useRef<HTMLDivElement>(null);

  const CloseMenu = () => {
    GifPickerRef.current?.hidePopover();
  };

  useEffect(() => {
    if (CurrentOption === "gifs") {
      SetOffsetTop(GifButtonRef.current?.offsetTop ?? 0);
      setOffsetLeft(GifButtonRef.current?.offsetLeft ?? 0);
      SetMainSearchValue("gifs");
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
    console.log(SelectedGifUrl);
  }, [SelectedGifUrl, SelectedGifId]);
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
    <div
      className="GifPickMenu"
      id={id ? id : "GifPickMenu"}
      popover="auto"
      onToggle={(e) => {
        if (e.currentTarget.matches(":popover-open")) SetGif(true);
        else SetGif(false);
      }}
      ref={GifPickerRef}
      style={{ positionAnchor: anchor }}
    >
      <div className="GifPickMenuInner">
        <div className="GifPickNav">
          <div
            className={
              CurrentOption === "search"
                ? "GifContentSilder GIFsSearchActive"
                : "GifContentSilder"
            }
            style={{ left: offsetLeft, top: offsetTop }}
          />
          <span className="GifPickNavOptions">
            <button onClick={() => SetCurrentOption("gifs")} ref={GifButtonRef}>
              GIFs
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
                          onClick={() => {
                            (SetSelectedGifUrl(g.file.hd.gif.url),
                              SetSelectedGifId(g.id),
                              onGifClick?.(),
                              CloseMenu());
                          }}
                        />
                      ))}
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GifPicker;
