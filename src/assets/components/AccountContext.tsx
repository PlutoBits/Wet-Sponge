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
    let unsubSnap: (() => void) | undefined;
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      unsubSnap?.();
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
      unsubSnap = onSnapshot(doc(db, "publicUserInfo", user.uid), (snap) => {
        const data = snap.data();
        const creationTime = user.metadata.creationTime;
        SetUserData({
          createdAt:
            data?.createdAt ??
            (creationTime
              ? Timestamp.fromDate(new Date(creationTime))
              : Timestamp.now()),
          username: data?.username || Profile,
          displayName: data?.displayName || Profile,
          Bio: data?.Bio || (Profile === "Dowg" ? "A Dowg" : "A Cat"),
          Profile: data?.Profile || "Unknown",
          followers: data?.followers ?? 0,
          following: data?.following ?? 0,
        });
        if (user.email && user.email !== data?.email) {
          if (data?.username)
            setDoc(
              doc(db, "usernames", data.username),
              { email: user.email, uid: user.uid },
              { merge: true },
            );
          setDoc(
            doc(db, "User", user.uid),
            { email: user.email },
            { merge: true },
          );
        }
        setLoading(false);
      });
    });
    return () => {
      unsubSnap?.();
      unsubAuth();
    };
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
