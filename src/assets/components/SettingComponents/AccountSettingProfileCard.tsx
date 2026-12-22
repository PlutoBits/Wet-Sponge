import { FaCamera } from "react-icons/fa";
import { FaPen } from "react-icons/fa";
import { FaSave } from "react-icons/fa";
import { useUser } from "../AccountContext";
import { useEffect, useRef, useState } from "react";
import { ChangeProfile, UpdateBio } from "#/Config/Functions";
import ProfileImage from "../ProfileImage";
import BlueMan from "@Profiles/BlueMan.png";
import BlueWoman from "@Profiles/BlueWoman.png";
import Dowg from "@Profiles/Dowg.png";
import Cat from "@Profiles/Cat.png";
import BlueHuman from "@Profiles/BlueHuman.png";
import Fox from "@Profiles/Fox.png";
import GreenLady from "@Profiles/GreenLady.png";
import HeadphoneLady from "@Profiles/HeadphoneLady.png";
import OrangeGirl from "@Profiles/OrangeGirl.png";
import ReactHuman from "@Profiles/ReactHuman.png";
import Someone from "@Profiles/Someone.png";

function ProfileCard({
  className,
  pen,
  AccountData,
}: {
  AccountData: { username: string; display: string; Bio: string };
  pen?: boolean;
  className?: string;
}) {
  const { SetUserData } = useUser();
  const [inEdit, SetEdit] = useState(false);
  const [Bio, setBio] = useState(AccountData.Bio);

  const ProfileChanger = useRef<HTMLDivElement>(null);
  const Profiles = [
    {
      onClick: () => ChangeUserProfile("BlueMan"),
      Image: BlueMan,
      alt: "Man In Blue",
    },
    {
      onClick: () => ChangeUserProfile("BlueWoman"),
      Image: BlueWoman,
      alt: "Woman In Blue",
    },
    {
      onClick: () => ChangeUserProfile("Cat"),
      Image: Cat,
      alt: "Cool Cat",
    },
    {
      onClick: () => ChangeUserProfile("Dowg"),
      Image: Dowg,
      alt: "Cool Dowg",
    },
    {
      onClick: () => ChangeUserProfile("Someone"),
      Image: Someone,
      alt: "Someone",
    },
    {
      onClick: () => ChangeUserProfile("BlueHuman"),
      Image: BlueHuman,
      alt: "A Blue Human",
    },
    {
      onClick: () => ChangeUserProfile("Fox"),
      Image: Fox,
      alt: "A Cool Fox",
    },
    {
      onClick: () => ChangeUserProfile("GreenLady"),
      Image: GreenLady,
      alt: "A Green Lady",
    },
    {
      onClick: () => ChangeUserProfile("HeadphoneLady"),
      Image: HeadphoneLady,
      alt: "A Lady wearing Headphones",
    },
    {
      onClick: () => ChangeUserProfile("OrangeGirl"),
      Image: OrangeGirl,
      alt: "A Orange Girl",
    },
    {
      onClick: () => ChangeUserProfile("ReactHuman"),
      Image: ReactHuman,
      alt: "ReactHuman",
    },
  ];
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!ProfileChanger.current) return;
    if (open) {
      ProfileChanger.current.showPopover();
    } else {
      ProfileChanger.current.hidePopover();
    }
  }, [open]);
  const ChangeUserProfile = (Profile: string) => {
    ChangeProfile(Profile);
    SetUserData((prew) => ({ ...prew, Profile }));
  };
  return (
    <>
      <div className="AccountSettingsProfileCard">
        <div className={`AccountSettingsProfileCardIcon ${className}`}>
          <ProfileImage />
          {pen && (
            <button className="PenButton" onClick={() => setOpen(!open)}>
              <FaCamera />
            </button>
          )}
        </div>
        <div className={`AccountSettingsProfileCardInfo ${className} g`}>
          <p className="z c">{AccountData.display}</p>
          <p className="AccountSettingsProfileCardInfoFollow c">
            @{AccountData.username}
          </p>
          <p className="AccountSettingsProfileCardInfoFollow cc">
            {pen ? (
              inEdit ? (
                <>
                  <input
                    placeholder={AccountData.Bio}
                    onChange={(e) => setBio(e.target.value)}
                    value={Bio}
                  ></input>
                  <button
                    className="PenButtonBio"
                    onClick={async (e) => {
                      e.preventDefault();
                      await UpdateBio(Bio);
                      SetUserData((prev) => ({ ...prev, Bio }));
                      SetEdit(false);
                    }}
                    type="submit"
                  >
                    {inEdit ? <FaSave /> : <FaPen />}
                  </button>
                </>
              ) : (
                <>
                  {pen && (
                    <>
                      <span className="BioText">{AccountData.Bio}</span>
                      <button
                        className="PenButtonBio"
                        onClick={() => SetEdit(!inEdit)}
                      >
                        {inEdit ? <FaSave /> : <FaPen />}
                      </button>
                    </>
                  )}
                </>
              )
            ) : (
              <>
                {pen && (
                  <>
                    <span className="BioText">{AccountData.Bio}</span>
                    <button
                      className="PenButtonBio"
                      onClick={() => SetEdit(!inEdit)}
                    >
                      {inEdit ? <FaSave /> : <FaPen />}
                    </button>
                  </>
                )}
              </>
            )}
          </p>
        </div>
      </div>

      <div
        className="ProfileChanger"
        popover="auto"
        ref={ProfileChanger}
        onToggle={(e) => {
          e.newState === "closed" && setOpen(false);
        }}
      >
        <div className="ProfileChangerTop">Profiles</div>
        <div className="ProfileChangerBottom">
          {Profiles.map((Profile) => (
            <button className="ProfileChangerProfile" onClick={Profile.onClick}>
              <img src={Profile.Image} alt={Profile.alt} />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProfileCard;
