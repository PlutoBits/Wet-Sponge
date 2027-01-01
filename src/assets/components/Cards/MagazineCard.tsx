import { useState } from "react";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";

type props = {
  chapter?: number;
  image?: string;
  title?: string;
  className?: string;
  index?: number;
  Motion?: boolean;
  artistId: string;
  type?: string;
};

function MagazineCard({
  chapter,
  image,
  title,
  className,
  index = 0,
  Motion,
  artistId,
  type,
}: props) {
  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    Motion ? (
      <motion.div
        className={`MagazineCard ${className}`}
        initial={Motion ? { opacity: 0, y: 10 } : false}
        whileInView={Motion ? { opacity: 1, y: 0 } : undefined}
        viewport={Motion ? { once: true, amount: 0.2 } : undefined}
        transition={
          Motion
            ? {
                duration: 0.2,
                delay: index * 0.1,
              }
            : undefined
        }
      >
        {children}
      </motion.div>
    ) : (
      <div className={`MagazineCard ${className}`}>{children}</div>
    );
  const [loaded, SetLoaded] = useState(false);
  return (
    <Wrapper>
      <div className="Top">
        {!loaded && (
          <Skeleton
            height={280}
            width={"clamp(165px, calc(50vw - 24px), 190px)"}
            style={{ transform: "translateY(-4px)" }}
          />
        )}
        {image && (
          <span className="MagazineCoverImg">
            <img
              className="cover"
              src={image}
              alt={title}
              onLoad={() => SetLoaded(true)}
              style={{ display: loaded ? "block" : "none" }}
              onError={(e) =>
                console.error(
                  `image ${title} failed to laod: ${e.currentTarget.src}`,
                )
              }
            />
            <code className="MagazineChapter">{`ch.${chapter ?? 0}`}</code>
            <code className="MagazineType">{type}</code>
          </span>
        )}
      </div>
      <div className="bottom">
        <span>
          <h1 className="MagazineTitle">{title}</h1>
          <p className="MagazineCreator">By {artistId}</p>
        </span>
      </div>
    </Wrapper>
  );
}

export default MagazineCard;
