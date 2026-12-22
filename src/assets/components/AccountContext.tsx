import { createContext, useContext, useState, useEffect } from "react";
import { type ReactNode } from "react";
import type { UserData } from "../types/Types";
import { DefaultUserRef } from "../types/Types";
import { auth, db } from "#/Config/FirebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { Timestamp } from "firebase/firestore/lite";
import { doc, onSnapshot, setDoc } from "firebase/firestore";

export const Profile = Math.random() < 0.5 ? "Dowg" : "Cat";

const UserContext = createContext<{
  UserData: UserData;
  SetUserData: React.Dispatch<React.SetStateAction<UserData>>;
  loading: boolean;
} | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [UserData, SetUserData] = useState<UserData>(DefaultUserRef);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setLoading(true);
      if (!user) {
        SetUserData({
          createdAt: Timestamp.now(),
          username: Profile.toLowerCase(),
          displayName: Profile,
          email: "",
          Bio: Profile === "Dowg" ? "A Dowg" : "A Cat",
          Profile: Profile,
          followers: 0,
          following: 0,
        });
        setLoading(false);
        return;
      }
      const unsubSnap = onSnapshot(
        doc(db, "publicUserInfo", user.uid),
        (snap) => {
          setLoading(true);
          const data = snap.data();
          SetUserData({
            createdAt: data?.createdAt ?? Timestamp.now(),
            username: data?.username || Profile,
            displayName: data?.displayName || Profile,
            email: data?.email ?? "",
            Bio: data?.Bio || (Profile === "Dowg" ? "A Dowg" : "A Cat"),
            Profile: data?.Profile || "Unknown",
            followers: data?.followers ?? 0,
            following: data?.following ?? 0,
          });
          if (user.email && user.email !== data?.email) {
            setDoc(
              doc(db, "publicUserInfo", user.uid),
              { email: user.email },
              { merge: true },
            );
            setDoc(
              doc(db, "User", user.uid),
              { email: user.email },
              { merge: true },
            );
          }
          setLoading(false);
        },
      );
      return () => unsubSnap();
    });
    return () => unsubAuth();
  }, []);

  return (
    <UserContext.Provider value={{ UserData, SetUserData, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside UserProvider");
  return ctx;
}
