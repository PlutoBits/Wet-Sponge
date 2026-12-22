import { useUser } from "./AccountContext";
import BlueMan from "@Profiles/BlueMan.png";
import BlueWoman from "@Profiles/BlueWoman.png";
import Dowg from "@Profiles/Dowg.png";
import Cat from "@Profiles/Cat.png";
import Unknown from "@Profiles/Unknown.png";
import BlueHuman from "@Profiles/BlueHuman.png";
import Fox from "@Profiles/Fox.png";
import GreenLady from "@Profiles/GreenLady.png";
import HeadphoneLady from "@Profiles/HeadphoneLady.png";
import OrangeGirl from "@Profiles/OrangeGirl.png";
import ReactHuman from "@Profiles/ReactHuman.png";
import Someone from "@Profiles/Someone.png";

function ProfileImage({ Profile }: { Profile?: string }) {
  const { UserData } = useUser();
  const Profiles = {
    BlueMan,
    Dowg,
    Cat,
    BlueWoman,
    BlueHuman,
    Fox,
    GreenLady,
    HeadphoneLady,
    OrangeGirl,
    ReactHuman,
    Someone,
  };
  const profile = Profile ?? UserData.Profile;
  return <img src={Profiles[profile as keyof typeof Profiles] ?? Unknown} />;
}

export default ProfileImage;
