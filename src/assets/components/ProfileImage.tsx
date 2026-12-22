import { useUser } from "./AccountContext";
import BlueMan from "@Profiles/BlueMan.png";
import BlueWoman from "@Profiles/BlueWoman.png";
import Dowg from "@Profiles/Dowg.png";
import Cat from "@Profiles/Cat.png";
import Unknown from "@Profiles/Unknown.png";

function ProfileImage({ Profile }: { Profile?: string }) {
  const { UserData } = useUser();
  const Profiles = { BlueMan, Dowg, Cat, BlueWoman };
  const profile = Profile ?? UserData.Profile;
  return <img src={Profiles[profile as keyof typeof Profiles] ?? Unknown} />;
}

export default ProfileImage;
