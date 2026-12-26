import { fetchFollowersList, fetchUserData } from "#/Config/Functions";
import { useEffect, useRef, useState } from "react";
import FollowUserSmallCard from "./Cards/FollowUserSmallCard";
import type { QueryDocumentSnapshot } from "firebase/firestore";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-toastify";

function FollowersPopover({
  TargetUid,
  open,
  onClose,
}: {
  TargetUid: string;
  open: boolean;
  onClose?: () => void;
}) {
  const FollowersPopoverRef = useRef<HTMLDivElement>(null);
  const [FollowersUsers, SetFollowersUsers] = useState<any[]>([]);
  const [UserDataFetched, SetUserDataFetched] = useState<any>({});
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!FollowersPopoverRef.current) return;
    if (open) {
      FollowersPopoverRef.current.showPopover();
    } else {
      FollowersPopoverRef.current.hidePopover();
    }
  }, [open]);

  useEffect(() => {
    if (!TargetUid) return;
    fetchUserData(TargetUid).then((e) => SetUserDataFetched(e));
  }, [TargetUid, open]);

  const loadPage = async (cursor?: QueryDocumentSnapshot) => {
    if (!TargetUid) return;
    if (!cursor) SetFollowersUsers([]);
    setLoading(true);
    try {
      const { entries, lastDoc: nextLastDoc } = await fetchFollowersList(
        TargetUid,
        cursor,
      );
      const users = await Promise.all(
        entries.map(async (entry) => {
          const user = await fetchUserData(entry.uid);
          return { ...user, followedOn: entry.followedOn };
        }),
      );

      if (cursor) {
        SetFollowersUsers((prev) => [...prev, ...users]);
      } else {
        SetFollowersUsers(users);
      }

      setLastDoc(nextLastDoc);
      setHasMore(entries.length === 20);
    } catch (error) {
      console.error(error);
      toast.error("Cound't fetch follower list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) loadPage();
  }, [open, TargetUid]);

  useEffect(() => {
    const el = sentinelRef.current;

    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore && !loading && lastDoc) {
        loadPage(lastDoc);
      }
    });

    observer.observe(el);

    return () => observer.disconnect();
  }, [hasMore, loading, lastDoc]);

  return (
    <div
      className="SidePopoveruCompartment"
      popover="auto"
      ref={FollowersPopoverRef}
      onToggle={(e) => {
        if (e.newState === "closed") onClose?.();
      }}
    >
      <div className="Insides">
        <div className="CompartmentTitle">Followers List</div>
        <div className="CompartmentContent">
          {FollowersUsers.map((user, key) => (
            <FollowUserSmallCard
              type="Follower since"
              Profile={user.Profile}
              date={user.followedOn
                ?.toDate()
                .toLocaleDateString()
                .replaceAll("/", " • ")}
              username={user.username}
              key={key}
            />
          ))}
          {loading &&
            Array.from({ length: 8 }).map((_, i) => (
              <div className="FollowingUser" key={i}>
                <Skeleton circle width={40} height={40} />
                <span>
                  <Skeleton width={100} height={14} />
                  <Skeleton width={140} height={12} />
                </span>
              </div>
            ))}
          <div ref={sentinelRef} />
        </div>
        <div className="CompartmentFooter">
          Following {UserDataFetched?.following} Followers{" "}
          {UserDataFetched?.followers}
        </div>
      </div>
    </div>
  );
}

export default FollowersPopover;
