import { Link } from "react-router-dom";
import { options } from "../types/Types";
import { useManga, useMusic } from "../../Config/Functions";
import Face from "../components/Face";
import MangaCard from "../components/MangaCard";
import MusicCard from "../components/MusicCard";
import { useRef, useEffect } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

function Home() {
  const {
    data: mangaData,
    fetchNextPage: fetchNextManga,
    hasNextPage: hasNextManga,
    isFetchingNextPage: isFetchingNextManga,
    isLoading: isMangaLoading,
  } = useManga();
  const manga = mangaData?.pages?.flatMap((page) => page.items) ?? [];

  const {
    data: musicData,
    fetchNextPage: fetchNextMusic,
    hasNextPage: hasNextMusic,
    isFetchingNextPage: isFetchingNextMusic,
    isLoading: isMusicLoading,
  } = useMusic();
  const music = musicData?.pages?.flatMap((page) => page.items) ?? [];

  const loadMangaMoreRef = useRef<HTMLDivElement>(null);
  const loadMusicMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = loadMangaMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextManga && !isFetchingNextManga) {
          fetchNextManga();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isFetchingNextManga, fetchNextManga, hasNextManga]);

  useEffect(() => {
    const el = loadMusicMoreRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextMusic && !isFetchingNextMusic) {
          fetchNextMusic();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isFetchingNextMusic, fetchNextMusic, hasNextMusic]);

  return (
    <>
      <div className="hero-page">
        <p className="handing">SQEEZING OUT ART.</p>
        <h1 className="title-home">Spongies</h1>
        <p className="aboutwebsite">
          Stories, animations, and music created by Wet Sponge.
        </p>
        <div className="button-grid">
          {options.map((option, index) => (
            <Link to={option.path} key={index} className="button">
              {option.icon}
              {option.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="Shows">
        <div className="ShowRow">
          <div className="ShowTitleRow">
            <div className="ShowTitle">Manga</div>
          </div>
          <div className="ShowColumn">
            {isMangaLoading
              ? Array.from({ length: 10 }).map((_, i) => (
                  <Skeleton
                    key={i}
                    style={{ height: "482px", width: "260px" }}
                  />
                ))
              : manga.map((item) => <MangaCard key={item.id} {...item} />)}
            <div ref={loadMangaMoreRef} />
            {isFetchingNextManga && (
              <div className="SideLoadingFooter">
                <Face type="happy" text="Loading" />
              </div>
            )}
          </div>
        </div>
        <div className="ShowRow">
          <div className="ShowTitleRow">
            <div className="ShowTitle">Music</div>
          </div>
          <div className="ShowColumn">
            {isMusicLoading
              ? Array.from({ length: 10 }).map((_, i) => (
                  <Skeleton
                    key={i}
                    style={{ height: "482px", width: "260px" }}
                  />
                ))
              : music.map((item) => <MusicCard key={item.id} {...item} />)}
            <div ref={loadMusicMoreRef} />
            {isFetchingNextMusic && (
              <div className="SideLoadingFooter">
                <Face type="happy" text="Loading" />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
