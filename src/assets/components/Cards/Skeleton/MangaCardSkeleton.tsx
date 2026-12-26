import Skeleton from "react-loading-skeleton";

function MangaCardSkeleton() {
  return (
    <div className={`MangaCard MangaCardSkele`}>
      <div className="Top">
        <Skeleton
          height={380}
          width={258}
          style={{ transform: "translateY(-4px)" }}
        />
      </div>
      <div className="bottom">
        <span>
          <h1 className="MangaTitle">
            <Skeleton width={"15rem"} />
          </h1>
          <p className="releasedate">
            <Skeleton width={"10rem"} />
          </p>
        </span>
        <div className="option">
          <span className="firstOptions">
            <span>
              <Skeleton width={30} height={20} />
            </span>
            <span>
              <Skeleton width={30} height={20} />
            </span>
          </span>
          <span className="secondOptions">
            <Skeleton width={30} height={20} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default MangaCardSkeleton;
