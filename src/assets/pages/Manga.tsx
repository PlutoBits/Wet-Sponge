import MangaCard from "../components/MangaCard";
import { useManga } from "../../Config/Functions";
import Skeleton from "react-loading-skeleton";
import { useEffect, useRef } from "react";
import Face from "../components/Face";

function Manga() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useManga();
  const manga = data?.pages.flatMap((page) => page.items) ?? [];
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
        <div className="handing">MANGA</div>
        <div className="title">
          Original chapters from the Wet Sponge shelf.
        </div>
        <div className="aboutwebsite">
          Read vertically, save progress, and keep the studio library close.
        </div>
      </div>

      <div
        className="Container"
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
            <Skeleton key={i} style={{ height: "482px", width: "260px" }} />
          ))
        ) : (
          <>
            {manga.map((item) => (
              <MangaCard key={item.id} {...item} />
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
export default Manga;
