import Skeleton from "react-loading-skeleton";

function PostCardSkeleton() {
  return (
    <div className="PostCards">
      <span className="PostCardsScoreArrows">
        <Skeleton
          style={{ clipPath: "polygon(50% 45%, 0% 100%, 100% 100%)" }}
          width={"1rem"}
        />
        <Skeleton width={"1rem"} />
        <Skeleton
          style={{ clipPath: "polygon(50% 55%, 0 0, 100% 0)" }}
          width={"1rem"}
        />
      </span>
      <span className="PostCardsContent">
        <div className="Text">
          <p className="PostProfilePart">
            <Skeleton width="9rem" />
          </p>
          <h1>
            <Skeleton width={"10rem"} />
          </h1>
          <p>
            <Skeleton width={"19rem"} />
          </p>
        </div>
        <div className="bottomOptions">
          <span>
            <button
              style={{
                border: "1px solid var(--border)",
                borderRadius: "15px",
                maxWidth: "3rem",
                overflow: "hidden",
              }}
            >
              <Skeleton style={{ minWidth: "5rem" }} />
            </button>
            <button
              style={{
                border: "1px solid var(--border)",
                borderRadius: "15px",
                maxWidth: "3rem",
                overflow: "hidden",
              }}
            >
              <Skeleton style={{ minWidth: "5rem" }} />
            </button>
          </span>
        </div>
      </span>
    </div>
  );
}

export default PostCardSkeleton;
