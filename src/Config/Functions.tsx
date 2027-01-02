import {
  getDocs,
  getDoc,
  collection,
  Timestamp,
  doc,
  setDoc,
  query,
  where,
  orderBy,
  startAfter,
  limit,
  QueryDocumentSnapshot,
  writeBatch,
  serverTimestamp,
  increment,
  deleteDoc,
  addDoc,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "./FirebaseConfig";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
  verifyBeforeUpdateEmail,
  sendEmailVerification,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export type MagazineItems = {
  id: string;
  chapter?: number;
  image?: string;
  releasedate?: Timestamp;
  title?: string;
  artistId: string;
};
export type MusicItems = {
  id: string;
  title?: string;
  image?: string;
};

async function fetchMagazineCard(lastDoc?: QueryDocumentSnapshot) {
  const q = lastDoc
    ? query(
        collection(db, "Magazines"),
        orderBy("releasedate", "desc"),
        startAfter(lastDoc),
        limit(10),
      )
    : query(
        collection(db, "Magazines"),
        orderBy("releasedate", "desc"),
        limit(10),
      );
  const snap = await getDocs(q);
  return {
    items: snap.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() }) as MagazineItems,
    ),
    lastDoc: snap.docs[snap.docs.length - 1] ?? null,
  };
}

export function useMagazines() {
  return useInfiniteQuery({
    queryKey: ["Magazines"],
    queryFn: ({ pageParam }) => fetchMagazineCard(pageParam),
    initialPageParam: undefined as QueryDocumentSnapshot | undefined,
    getNextPageParam: (lastPage) => lastPage.lastDoc ?? undefined,
  });
}

async function fetchMusic(lastDoc?: QueryDocumentSnapshot) {
  const q = lastDoc
    ? query(
        collection(db, "Music"),
        orderBy("releasedate", "desc"),
        startAfter(lastDoc),
        limit(10),
      )
    : query(collection(db, "Music"), orderBy("releasedate", "desc"), limit(10));
  const snap = await getDocs(q);
  return {
    items: snap.docs.map(
      (doc) => ({ id: doc.id, ...doc.data() }) as MusicItems,
    ),
    lastDoc: snap.docs[snap.docs.length - 1] ?? null,
  };
}

export function useMusic() {
  return useInfiniteQuery({
    queryKey: ["music"],
    queryFn: ({ pageParam }) => fetchMusic(pageParam),
    initialPageParam: undefined as QueryDocumentSnapshot | undefined,
    getNextPageParam: (lastPage) => lastPage.lastDoc ?? undefined,
  });
}
export async function fetchUserData(uid: string): Promise<UserData> {
  const snap = await getDoc(doc(db, "publicUserInfo", uid));
  const data = snap.data() as UserData | undefined;
  return {
    ...data,
    followers: data?.followers ?? 0,
    following: data?.following ?? 0,
  } as UserData;
}

export async function UpdateBio(newBio: string) {
  const user = auth.currentUser;
  if (!user) return;

  await setDoc(
    doc(db, "publicUserInfo", user.uid),
    { Bio: newBio },
    { merge: true },
  );
}

export const UpdateUsername = async (username: string, uid: string) => {
  const snap = await getDoc(doc(db, "User", uid));
  const old = snap.data()?.username;
  const email = snap.data()?.email;
  const next = username.toLowerCase();
  await setDoc(doc(db, "usernames", next), { email, uid });
  await Promise.all([
    setDoc(doc(db, "publicUserInfo", uid), { username: next }, { merge: true }),
    setDoc(doc(db, "User", uid), { username: next }, { merge: true }),
  ]);
  if (old && old !== next) await deleteDoc(doc(db, "usernames", old));
};
export const UpdateDisplayName = (displayName: string, uid: string) => {
  return Promise.all([
    setDoc(
      doc(db, "publicUserInfo", uid),
      { displayName: displayName },
      { merge: true },
    ),
    setDoc(doc(db, "User", uid), { displayName: displayName }, { merge: true }),
  ]);
};

export const UpdateEmail = async (email: string) => {
  const user = auth.currentUser;
  if (!user) throw new Error("Not signed in");
  await verifyBeforeUpdateEmail(user, email);
};

export const getEmailFromUsername = async ({
  username,
}: {
  username: string;
}) => {
  const snap = await getDoc(doc(db, "usernames", username.toLowerCase()));
  return snap.exists() ? snap.data().email : null;
};

export const sendVerification = async () => {
  if (auth.currentUser) {
    await sendEmailVerification(auth.currentUser);
  }
};

export const LogOut = async () => {
  const user = auth.currentUser;
  if (!user) return;
  await signOut(auth);
};
import { Profile } from "#/assets/components/AccountContext";
import type { CafePost, loadedCafePost, UserData } from "#/assets/types/Types";
import { useEffect, useState } from "react";
export async function SetUpUser({
  uid,
  username,
  email,
}: {
  uid: string;
  username: string;
  email: string;
}) {
  const pub = await getDoc(doc(db, "publicUserInfo", uid));
  if (pub.data()?.username) return;

  const batch = writeBatch(db);
  batch.set(
    doc(db, "publicUserInfo", uid),
    {
      Bio: "",
      createdAt: Timestamp.now(),
      displayName: username,
      username: username.toLowerCase(),
      Profile: Profile,
    },
    { merge: true },
  );
  batch.set(
    doc(db, "User", uid),
    {
      Bio: "",
      createdAt: Timestamp.now(),
      displayName: username,
      email,
      username: username.toLowerCase(),
    },
    { merge: true },
  );
  batch.set(doc(db, "usernames", username.toLowerCase()), { email, uid });
  await batch.commit();
}

export async function isUsernameTaken(username: string) {
  const q = query(
    collection(db, "publicUserInfo"),
    where("username", "==", username.toLowerCase()),
  );
  const snap = await getDocs(q);
  return !snap.empty;
}

export async function LoginWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    const username = user.displayName
      ? user.displayName.toLowerCase().replace(/[^a-z0-9_]/g, "_")
      : user.email!.split("@")[0];
    let suffixUsername = username;
    if (await isUsernameTaken(suffixUsername)) {
      while (await isUsernameTaken(suffixUsername))
        suffixUsername = `${suffixUsername}_${Math.floor(Math.random() * 10000)}`;
    }
    await SetUpUser({ uid: user.uid, username, email: user.email! });
    return "true";
  } catch (error) {
    console.error("Error during Google login:", error);
    return getPlainError(error);
  }
}

export async function classicSignUp({
  password,
  email,
  username,
}: {
  password: string;
  email: string;
  username: string;
}) {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );
  await SetUpUser({
    uid: userCredential.user.uid,
    username: username,
    email: email,
  });
}

export async function classicLogin({
  password,
  email,
}: {
  password: string;
  email: string;
}) {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );
  return userCredential.user;
}

export function getPlainError(error: unknown): string {
  console.error(error);
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : "";
  switch (code) {
    case "auth/email-already-in-use":
      return "Email in use.";
    case "auth/invalid-email":
      return "That email doesn't look right.";
    case "auth/weak-password":
      return "Password is too weak.";
    case "auth/user-not-found":
      return "User doesn't exist.";
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Wrong email or password or User doesn't exist.";
    case "auth/too-many-requests":
      return "Too many attempts.";
    case "auth/network-request-failed":
      return "Database can't be reached.";
    case "auth/operation-not-allowed":
      return "Operation rejected.";
    case "auth/popup-closed-by-user":
      return "Sign-in cancelled.";
    case "auth/popup-blocked":
      return "Allow pop-ups for this site, then try again.";
    case "auth/unauthorized-domain":
      return "Something went wrong, try again.";
    case "auth/requires-recent-login":
      return "Please sign in again, then try again.";
    case "auth/user-disabled":
      return "This account is disabled.";
    case "permission-denied":
      return "You don't have permission to do that.";
    case "unavailable":
      return "Database can't be reached.";
    case "auth/account-exists-with-different-credential":
      return "Account already exists with different sign-in.";
    case "auth/credential-already-in-use":
      return "Account already exists with different sign-in.";
    default:
      return "Something went wrong. Please try again.";
  }
}

export const togglePrivacy = async (value: boolean) => {
  const user = auth.currentUser;
  if (!user) return;
  const ref = doc(db, "watchList", user.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    await setDoc(ref, { privacy: value });
  } else {
    await setDoc(ref, { privacy: value }, { merge: true });
  }
};

export const ValuePrivacy = async () => {
  const user = auth.currentUser;
  if (!user) return false;
  const ref = doc(db, "watchList", user.uid);
  const snap = await getDoc(ref);
  return snap.data()?.privacy ?? false;
};

export const SearchUserByUsername = async (handle: string) => {
  const q = query(
    collection(db, "publicUserInfo"),
    where("username", "==", handle),
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { uid: d.id, ...d.data() };
};

export const FollowUser = async (uid: string, targetUid: string) => {
  if (uid === targetUid) return;
  const batch = writeBatch(db);

  const followingDoc = doc(db, "publicUserInfo", uid, "following", targetUid);
  const followDoc = doc(db, "publicUserInfo", targetUid, "followers", uid);

  batch.set(followingDoc, { createdAt: serverTimestamp() });
  batch.set(followDoc, { createdAt: serverTimestamp() });

  batch.update(doc(db, "publicUserInfo", targetUid), {
    followers: increment(1),
  });
  batch.update(doc(db, "publicUserInfo", uid), { following: increment(1) });

  await batch.commit();
};

export const UnFollowUser = async (uid: string, targetUid: string) => {
  if (uid === targetUid) return;

  const batch = writeBatch(db);

  const followingDoc = doc(db, "publicUserInfo", uid, "following", targetUid);
  const followDoc = doc(db, "publicUserInfo", targetUid, "followers", uid);

  batch.update(doc(db, "publicUserInfo", uid), { following: increment(-1) });
  batch.update(doc(db, "publicUserInfo", targetUid), {
    followers: increment(-1),
  });

  batch.delete(followingDoc);
  batch.delete(followDoc);

  await batch.commit();
};

export const isFollowed = async (uid: string, targetUid: string) => {
  if (uid === targetUid) return;

  const snap = await getDoc(
    doc(db, "publicUserInfo", uid, "following", targetUid),
  );

  return snap.exists();
};

export const fetchFollowingList = async (
  uid: string,
  lastDoc?: QueryDocumentSnapshot,
) => {
  const col = collection(db, "publicUserInfo", uid, "following");
  const q = lastDoc
    ? query(col, orderBy("createdAt", "asc"), startAfter(lastDoc), limit(20))
    : query(col, orderBy("createdAt", "asc"), limit(20));
  const snap = await getDocs(q);
  return {
    entries: snap.docs.map((d) => ({
      uid: d.id,
      followedOn: d.data().createdAt,
    })),

    lastDoc: snap.docs.at(-1) ?? null,
  };
};
export const fetchFollowersList = async (
  uid: string,
  lastDoc?: QueryDocumentSnapshot,
) => {
  const col = collection(db, "publicUserInfo", uid, "followers");
  const q = lastDoc
    ? query(col, orderBy("createdAt", "asc"), startAfter(lastDoc), limit(20))
    : query(col, orderBy("createdAt", "asc"), limit(20));
  const snap = await getDocs(q);
  return {
    entries: snap.docs.map((d) => ({
      uid: d.id,
      followedOn: d.data().createdAt,
    })),

    lastDoc: snap.docs.at(-1) ?? null,
  };
};

export const ChangeProfile = async (profile: string) => {
  const user = auth.currentUser;
  if (!user) return;
  setDoc(
    doc(db, "publicUserInfo", user.uid),
    { Profile: profile },
    { merge: true },
  );
};

export const Post = async ({
  body,
  title,
  spoiler,
  attachmentUrl,
  attachmentId,
}: {
  body?: string;
  title?: string;
  spoiler: boolean;
  attachmentUrl?: string;
  attachmentId?: number;
}) => {
  const user = auth.currentUser;
  if (!user?.uid || !user?.emailVerified) return;
  await addDoc(collection(db, "CafePosts"), {
    uid: user.uid,
    title: title?.trim(),
    body: body?.trim(),
    score: 0,
    commentCount: 0,
    spoiler: spoiler,
    createdAt: serverTimestamp(),
    edited: false,
    attachmentUrl: attachmentUrl,
    attachmentId: attachmentId,
  });
};
export const Vote = async (postId: string, value: 1 | -1, delta: number) => {
  const user = auth.currentUser;
  if (!user) return;
  const batch = writeBatch(db);
  batch.set(doc(db, "CafePosts", postId, "votes", user.uid), {
    value: value,
  });
  batch.update(doc(db, "CafePosts", postId), {
    score: increment(delta),
  });
  await batch.commit();
};
export const fetchUsersVoteValue = async (postId: string) => {
  const user = auth.currentUser;
  if (!user) return;
  const snap = await getDoc(doc(db, "CafePosts", postId, "votes", user.uid));
  if (!snap.exists()) return;
  return snap.data().value;
};
export const unVote = async (postId: string) => {
  const user = auth.currentUser;
  if (!user) return;
  const snap = await getDoc(doc(db, "CafePosts", postId, "votes", user.uid));
  if (!snap.exists()) return;
  const batch = writeBatch(db);
  if (snap.data().value === -1) {
    batch.delete(doc(db, "CafePosts", postId, "votes", user.uid));
    batch.update(doc(db, "CafePosts", postId), { score: increment(1) });
  } else if (snap.data().value === 1) {
    batch.delete(doc(db, "CafePosts", postId, "votes", user.uid));
    batch.update(doc(db, "CafePosts", postId), { score: increment(-1) });
  }
  batch.commit();
};
export const DeletePost = async (PostId: string) => {
  const user = auth.currentUser;
  if (!user) return;
  await deleteDoc(doc(db, "CafePosts", PostId));
};
export const EditPost = async ({
  PostId,
  body,
  title,
  spoiler,
  attachmentId,
  attachmentUrl,
}: {
  PostId: string;
  body?: string;
  title?: string;
  spoiler: boolean;
  attachmentUrl?: string;
  attachmentId?: number;
}) => {
  const user = auth.currentUser;
  if (!user) return;
  await updateDoc(doc(db, "CafePosts", PostId), {
    title: title?.trim() ?? "",
    body: body?.trim() ?? "",
    spoiler: spoiler,
    edited: true,
    attachmentId: attachmentId ?? 0,
    attachmentUrl: attachmentUrl ?? "",
  });
};

export const UsePosts = () => {
  const [posts, setPosts] = useState<loadedCafePost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, "CafePosts"),
      orderBy("createdAt", "desc"),
      limit(20),
    );

    const unSub = onSnapshot(q, async (snap) => {
      const loaded = await Promise.all(
        snap.docs.map(async (d) => {
          const data = d.data() as CafePost;
          return { ...data, id: d.id, user: await fetchUserData(data.uid) };
        }),
      );
      const hots = (p: CafePost) => {
        const created = p.createdAt?.toMillis() ?? Date.now();
        const hoursOld = (Date.now() - created) / 3600000;
        return p.score / Math.pow(hoursOld + 2, 1.5);
      };
      setPosts(loaded as loadedCafePost[]);
      posts.sort((a, b) => hots(b) - hots(a));
      setLoading(false);
    });

    return unSub;
  }, []);

  return { posts, loading };
};
