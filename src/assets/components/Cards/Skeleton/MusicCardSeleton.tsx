import Skeleton from "react-loading-skeleton";

function MusicCardSkeleton() {
  return (
    <div className={`MusicCard MusicCardSke`}>
      <div className="MusicCardTop">
        <Skeleton height={180} width={180} className="MusicCardTopImgSkeke" />
      </div>
      <div className="MusicCardbottom">
        <h1>
          <Skeleton height={"0.7rem"} width={"7rem"} />
        </h1>
        <p>
          <Skeleton height={"0.6rem"} width={"5rem"} />
        </p>
      </div>
    </div>
  );
}

export default MusicCardSkeleton;
