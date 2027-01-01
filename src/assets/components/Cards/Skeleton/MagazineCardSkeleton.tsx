import Skeleton from "react-loading-skeleton";

function MagazineCardSkeleton() {
  return (
    <div className={`MagazineCard MagazineCardSkele`}>
      <div className="Top">
        <Skeleton
          height={272}
          width={"clamp(165px, calc(50vw - 24px), 190px)"}
          style={{ transform: "translateY(-4px)", marginTop: "5px" }}
        />
      </div>
      <div className="bottom">
        <span>
          <h1 className="MagazineTitle">
            <Skeleton width={"15rem"} />
          </h1>
          <p className="releasedate">
            <Skeleton width={"10rem"} />
          </p>
        </span>
      </div>
    </div>
  );
}

export default MagazineCardSkeleton;
