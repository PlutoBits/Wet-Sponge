import { Link } from "react-router-dom";
import { options } from "../types/Types";
import { useManga, useMusic } from "../../Config/Functions";
import { useRef, useEffect, useState } from "react";
import Face from "../components/Face";
import MangaCard from "../components/Cards/MangaCard";
import MusicCard from "../components/Cards/MusicCard";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import MusicCardSkeleton from "../components/Cards/Skeleton/MusicCardSeleton";
import MangaCardSkeleton from "../components/Cards/Skeleton/MangaCardSkeleton";

function Home() {
  const {
    data: mangaData,
    fetchNextPage: fetchNextManga,
    hasNextPage: hasNextManga,
    isFetchingNextPage: isFetchingNextManga,
    isLoading: isMangaLoading,
    isError: isMangaError,
  } = useManga();
  const manga = mangaData?.pages?.flatMap((page) => page.items) ?? [];

  const {
    data: musicData,
    fetchNextPage: fetchNextMusic,
    hasNextPage: hasNextMusic,
    isFetchingNextPage: isFetchingNextMusic,
    isLoading: isMusicLoading,
    isError: isMusicError,
  } = useMusic();
  const music = musicData?.pages?.flatMap((page) => page.items) ?? [];

  const loadMangaMoreRef = useRef<HTMLDivElement>(null);
  const loadMusicMoreRef = useRef<HTMLDivElement>(null);
  const MangaRowRef = useRef<HTMLDivElement>(null);
  const MusicRowRef = useRef<HTMLDivElement>(null);
  const [MangaLeftArrow, SetMangaLeftArrow] = useState(false);
  const [MangaRightArrow, SetMangaRightArrow] = useState(false);
  const [MusicLeftArrow, SetMusicLeftArrow] = useState(false);
  const [MusicRightArrow, SetMusicRightArrow] = useState(false);

  useEffect(() => {
    const EL = MangaRowRef.current;
    if (!EL) return;
    const update = () => {
      SetMangaLeftArrow(EL.scrollLeft > 0);
      SetMangaRightArrow(EL.scrollLeft + EL.clientWidth < EL.scrollWidth - 1);
    };
    update();
    EL.addEventListener("scroll", update);
    return () => EL.removeEventListener("scroll", update);
  }, [manga.length]);

  useEffect(() => {
    const EL = MusicRowRef.current;
    if (!EL) return;
    const update = () => {
      SetMusicLeftArrow(EL.scrollLeft > 0);
      SetMusicRightArrow(EL.scrollLeft + EL.clientWidth < EL.scrollWidth - 1);
    };
    update();
    EL.addEventListener("scroll", update);
    return () => EL.removeEventListener("scroll", update);
  }, [music.length]);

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

  const scrollMangaRow = (dir: number) => {
    const el = MangaRowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const scrollMusicRow = (dir: number) => {
    const el = MusicRowRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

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
        <p className="handing">SQUEEZING OUT ART.</p>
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
          {MangaLeftArrow && (
            <div className={"RowArrow RowArrowLeft"}>
              <button onClick={() => scrollMangaRow(-1)}>
                <IoIosArrowBack />
              </button>
            </div>
          )}
          <div className="ShowColumn" ref={MangaRowRef}>
            {isMangaError ? (
              <Face text="unable to load content." type="sad" />
            ) : isMangaLoading ? (
              Array.from({ length: 10 }).map((_, i) => <MangaCardSkeleton />)
            ) : (
              <>
                {manga.map((item) => (
                  <MangaCard key={item.id} {...item} Motion={false} />
                ))}
                <div ref={loadMangaMoreRef} />
              </>
            )}
            {isFetchingNextManga && (
              <div className="SideLoadingFooter">
                <Face type="happy" text="Loading" />
              </div>
            )}
          </div>
          {MangaRightArrow && (
            <div className={`RowArrow RowArrowRight`}>
              <button onClick={() => scrollMangaRow(1)}>
                <IoIosArrowForward />
              </button>
            </div>
          )}
        </div>
        <div className="ShowRow">
          <div className="ShowTitleRow">
            <div className="ShowTitle">Music</div>
          </div>
          {MusicLeftArrow && (
            <div className={`RowArrow RowArrowLeft`}>
              <button onClick={() => scrollMusicRow(-1)}>
                <IoIosArrowBack />
              </button>
            </div>
          )}
          <div className="ShowColumn" ref={MusicRowRef}>
            {isMusicError ? (
              <Face text="unable to load content." type="sad" />
            ) : isMusicLoading ? (
              Array.from({ length: 10 }).map((_, i) => <MusicCardSkeleton />)
            ) : (
              <>
                {music.map((item) => (
                  <MusicCard key={item.id} {...item} Motion={false} />
                ))}
                <div ref={loadMusicMoreRef} />
              </>
            )}
            {isFetchingNextMusic && (
              <div className="SideLoadingFooter">
                <Face type="happy" text="Loading" />
              </div>
            )}
          </div>
          {MusicRightArrow && (
            <div className={`RowArrow RowArrowRight`}>
              <button onClick={() => scrollMusicRow(1)}>
                <IoIosArrowForward />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Home;
