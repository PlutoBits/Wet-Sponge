import { Timestamp } from "firebase/firestore/lite";

export type UserData = {
  username: string;
  displayName: string;
  Bio: string;
  email?: string;
  createdAt: Timestamp;
  followers: number;
  following: number;
  Profile: "Dowg" | "Cat" | "BlueMan" | "BlueWoman" | any;
};
export type CafePost = {
  id: string;
  uid: string;
  body: string;
  title: string;
  score: number;
  commentCount: number;
  attachmentType?: string;
  attachmentId?: number;
  attachmentUrl?: string;
  spoiler: boolean;
  createdAt?: Timestamp;
  edited: boolean;
};
export type loadedCafePost = {
  id: string;
  uid: string;
  body: string;
  title: string;
  attachmentType?: string;
  attachmentId?: number;
  attachmentUrl?: string;
  score: number;
  spoiler: boolean;
  createdAt?: Timestamp;
  commentCount: number;
  edited: boolean;
  user: {
    username: string;
    displayName: string;
    Bio: string;
    email?: string;
    createdAt: Timestamp;
    followers: number;
    following: number;
    Profile: "Dowg" | "Cat" | "BlueMan" | "BlueWoman" | any;
  };
};

import { FaRegUser } from "react-icons/fa6";
export const DefaultUserRef: UserData = {
  createdAt: Timestamp.now(),
  displayName: "",
  Bio: "",
  email: "",
  username: "",
  Profile: "",
  followers: 0,
  following: 0,
};

const Home = lazy(() => import("#/assets/pages/Home"));
const Cafe = lazy(() => import("#/assets/pages/Cafe"));
const Magazines = lazy(() => import("#/assets/pages/Magazines"));
const Music = lazy(() => import("#/assets/pages/Music"));
const About = lazy(() => import("#/assets/pages/About"));
const Account = lazy(() => import("#/assets/pages/Account"));
const Terms = lazy(() => import("#/assets/pages/Terms"));
const Profile = lazy(() => import("#/assets/pages/Profile"));
export const PagesContent = [
  {
    name: "/Home",
    element: <Home />,
  },
  {
    name: "/Magazine",
    element: <Magazines />,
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
    name: "Read Magazines",
    path: "/Magazine",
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
import { lazy } from "react";
export const tabs = [
  { name: "Profile", icon: <FaRegUser /> },
  { name: "Detail", icon: <TbListDetails /> },
  { name: "Privacy", icon: <MdOutlinePrivacyTip /> },
  { name: "Security", icon: <GoShieldCheck /> },
];
