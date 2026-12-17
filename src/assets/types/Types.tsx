import {
  Home,
  Manga,
  Music,
  Cafe,
  About,
  Account,
  Terms,
  Profile,
} from "../pages/path";
import { Timestamp } from "firebase/firestore/lite";

import type { IconType } from "react-icons";
export type UserData = {
  username: string;
  displayName: string;
  Bio: string;
  email: string;
  createdAt: Timestamp;
  followers: number;
  followings: number;
  Profile: IconType;
};
import { FaRegUser, FaShieldDog } from "react-icons/fa6";
export const DefaultUserRef: UserData = {
  createdAt: Timestamp.now(),
  displayName: "",
  Bio: "",
  email: "",
  username: "",
  Profile: FaShieldDog,
  followers: 0,
  followings: 0,
};
export const PagesContent = [
  {
    name: "/Home",
    element: <Home />,
  },
  {
    name: "/Manga",
    element: <Manga />,
  },
  {
    name: "/Music",
    element: <Music />,
  },
  {
    name: "/Cafe",
    element: <Cafe />,
  },
  {
    name: "/About",
    element: <About />,
  },
  {
    name: "/Account",
    element: <Account />,
  },
  {
    name: "/Terms",
    element: <Terms />,
  },
  {
    name: "/:username",
    element: <Profile />,
  },
];

export const AccountCardDate = [
  {
    name: "Reading History",
    DataMap: [
      { name: "Rain Arc Signal" },
      { name: "Subway Loop: Pilot" },
      { name: "Ink Wave" },
    ],
  },
  {
    name: "Listening History",
    DataMap: [
      { name: "Rain Arc Signal" },
      { name: "Subway Loop: Pilot" },
      { name: "Ink Wave" },
    ],
  },
  {
    name: "Saved Music",
    DataMap: [
      { name: "Rain Arc Signal" },
      { name: "Subway Loop: Pilot" },
      { name: "Ink Wave" },
      { name: "Ink Wave" },
    ],
  },
];

export const ArticleData = [
  {
    Articletitle: "Manager",
    Articledescription: "SHRI",
  },
  {
    Articletitle: "Founder",
    Articledescription: "Friday / G7",
  },
  {
    Articletitle: "Co-Founders",
    Articledescription: "CRISPY / ZEN / SHRI",
  },
  {
    Articletitle: "Developer",
    Articledescription: "PlutoBits",
  },
];
export const ButtonData = [
  {
    Name: "Contact",
    url: "/404",
  },
  {
    Name: "Privacy Policy",
    url: "/404",
  },
  {
    Name: "Terms of Service",
    url: "/terms",
  },
  {
    Name: "Discord",
    url: "https://discord.gg/WbNGbu4WzB",
  },
  {
    Name: "Instagram",
    url: "https://www.instagram.com/wetsponge_st?igsi=MXBtbXJ5NThwMjZwOA==",
  },
  {
    Name: "YouTube",
    url: "https://www.youtube.com/@wetSpongest",
  },
];

import { GoShieldCheck } from "react-icons/go";
import { LuMusic4 } from "react-icons/lu";
import { MdBookmarkBorder } from "react-icons/md";
import { TbListDetails } from "react-icons/tb";
import { IoCafeOutline } from "react-icons/io5";
export const options = [
  {
    name: "Read Manga",
    path: "/Manga",
    icon: <MdBookmarkBorder />,
  },
  {
    name: "Listen Music",
    path: "/Music",
    icon: <LuMusic4 />,
  },
  {
    name: "Cafe",
    path: "/Cafe",
    icon: <IoCafeOutline />,
  },
];
import { MdOutlinePrivacyTip } from "react-icons/md";
export const tabs = [
  { name: "Profile", icon: <FaRegUser /> },
  { name: "Detail", icon: <TbListDetails /> },
  { name: "Privacy", icon: <MdOutlinePrivacyTip /> },
  { name: "Security", icon: <GoShieldCheck /> },
];
