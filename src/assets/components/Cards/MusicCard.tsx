import { motion } from "framer-motion";
import type React from "react";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";

type Props = {
  image?: string;
  title?: string;
  index?: number;
  Motion?: boolean;
  artistId?: string;
};

function MusicCard({ image, title, index = 0, Motion, artistId }: Props) {
  const Wrapper = ({ children }: { children: React.ReactNode }) =>
    Motion ? (
      <motion.div
        className={`MusicCard`}
        initial={Motion ? { opacity: 0, y: 10 } : false}
        whileInView={Motion ? { opacity: 1, y: 0 } : undefined}
        viewport={Motion ? { once: true, amount: 0.2 } : undefined}
        transition={Motion ? { duration: 0.2, delay: index * 0.1 } : undefined}
      >
        {children}
      </motion.div>
    ) : (
      <div className={`MusicCard`}>{children}</div>
    );
  const [loaded, SetLoaded] = useState(false);
  return (
    <Wrapper>
      <div className="MusicCardTop">
        {!loaded && (
          <Skeleton height={180} width={180} className="MusicCardTopImgSkeke" />
        )}
        {image && (
          <img
            src={image}
            alt={title}
            onLoad={() => SetLoaded(true)}
            style={{ display: loaded ? "block" : "none" }}
          />
        )}
      </div>
      <div className="MusicCardbottom">
        <h1>{title}</h1>
        <p>By {artistId}</p>
      </div>
    </Wrapper>
  );
}

export default MusicCard;
