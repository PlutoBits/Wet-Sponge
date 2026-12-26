import { useMusic } from "../../Config/Functions";
import Face from "../components/Face";
import MusicCard from "../components/Cards/MusicCard";
import "react-loading-skeleton/dist/skeleton.css";
import { useEffect, useRef } from "react";
import MusicCardSkeleton from "../components/Cards/Skeleton/MusicCardSeleton";

function Music() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useMusic();
  const music = data?.pages?.flatMap((page) => page.items) ?? [];
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = loadMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isFetchingNextPage, fetchNextPage, hasNextPage]);

  return (
    <>
      <div className="intro">
        <div className="handing">MUSIC</div>
        <div className="title">
          Albums, singles, playlists, and OST from the studio.
        </div>
        <div className="aboutwebsite">
          Browse while the bottom player carries the queue across the site.
        </div>
      </div>

      <div
        className="MusicContainer"
        style={
          !isFetchingNextPage
            ? { paddingBottom: "30px" }
            : { paddingBottom: "0" }
        }
      >
        {isError ? (
          <Face text="unable to load content." type="sad" />
        ) : isLoading ? (
          Array.from({ length: 10 }).map((_, i) => (
            <MusicCardSkeleton key={i} />
          ))
        ) : (
          <>
            {music.map((item) => (
              <MusicCard key={item.id} {...item} />
            ))}
            <div ref={loadMoreRef} />
          </>
        )}
      </div>
      {isFetchingNextPage && (
        <div className="LoadingFooter">
          <Face type="happy" text="Loading" />
        </div>
      )}
    </>
  );
}
export default Music;
