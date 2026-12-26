import { motion } from "framer-motion";

type Props = {
  image?: string;
  title?: string;
  index?: number;
  Motion?: boolean;
  artistId?: string;
};

function MusicCard({ image, title, index = 0, Motion, artistId }: Props) {
  const Wrapper = Motion ? motion.div : "div";
  return (
    <Wrapper
      className={`MusicCard`}
      initial={Motion ? { opacity: 0, y: 10 } : false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.2,
        delay: index * 0.1,
      }}
    >
      <div className="MusicCardTop">
        {image && <img src={image} alt={title} />}
      </div>
      <div className="MusicCardbottom">
        <h1>{title}</h1>
        <p>By {artistId}</p>
      </div>
    </Wrapper>
  );
}

export default MusicCard;
