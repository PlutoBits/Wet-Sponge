import { motion } from "framer-motion";

type Props = {
  image?: string;
  title?: string;
  index?: number;
  Motion?: boolean;
};

function MusicCard({ image, title, index = 0, Motion }: Props) {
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
        {image && <img src={image} alt={title} className="cover" />}
      </div>
      <div className="MusicCardbottom">
        <h1 className="MusicCardtitle">{title}</h1>
      </div>
    </Wrapper>
  );
}

export default MusicCard;
