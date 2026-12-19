import { fetchFollowersList, fetchUserData } from "#/Config/Functions";
import { useEffect, useRef, useState } from "react";
import { useUser } from "./AccountContext";
import FollowUserSmallCard from "./FollowUserSmallCard";

function FollowersPopover({
  TargetUid,
  open,
  onClose,
}: {
  TargetUid: string;
  open: boolean;
  onClose?: () => void;
}) {
  const { UserData } = useUser();
  const FollowersPopoverRef = useRef<HTMLDivElement>(null);
  const [FollowersUsers, SetFollowersUsers] = useState<any[]>([]);
  const [UserDataFetched, SetUserDataFetched] = useState<any>({});
  useEffect(() => {
    if (!FollowersPopoverRef.current) return;
    if (open) {
      FollowersPopoverRef.current.showPopover();
    } else {
      FollowersPopoverRef.current.hidePopover();
    }
  }, [open]);
  useEffect(() => {
    fetchUserData(TargetUid).then((e) => SetUserDataFetched(e));
  }, [TargetUid]);
  useEffect(() => {
    fetchFollowersList(TargetUid).then(async (entries) => {
      const users = await Promise.all(
        entries.map(async (entry) => {
          const user = await fetchUserData(entry.uid);
          return { ...user, followedOn: entry.StartedFollowingOn };
        }),
      );
      SetFollowersUsers(users);
    });
  }, [TargetUid]);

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
              Profile={UserData.Profile}
              date={user.followedOn
                ?.toDate()
                .toLocaleDateString()
                .replaceAll("/", " • ")}
              username={user.username}
              key={key}
            />
          ))}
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
