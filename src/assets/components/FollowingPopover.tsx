import { fetchFollowingList, fetchUserData } from "#/Config/Functions";
import { useEffect, useRef, useState } from "react";
import { useUser } from "./AccountContext";
import FollowUserSmallCard from "./FollowUserSmallCard";

function FollowingPopover({
  TargetUid,
  open,
  onClose,
}: {
  TargetUid: string;
  open: boolean;
  onClose?: () => void;
}) {
  const { UserData } = useUser();
  const FollowingPopoverRef = useRef<HTMLDivElement>(null);
  const [FollowingUsers, SetFollowingUsers] = useState<any[]>([]);
  const [UserDataFetched, SetUserDataFetched] = useState<any>({});
  useEffect(() => {
    if (!FollowingPopoverRef.current) return;
    if (open) {
      FollowingPopoverRef.current.showPopover();
    } else {
      FollowingPopoverRef.current.hidePopover();
    }
  }, [open]);
  useEffect(() => {
    fetchUserData(TargetUid).then((e) => SetUserDataFetched(e));
  }, [TargetUid]);
  useEffect(() => {
    fetchFollowingList(TargetUid).then(async (entries) => {
      const users = await Promise.all(
        entries.map(async (entry) => {
          const user = await fetchUserData(entry.uid);
          return { ...user, followedOn: entry.followedOn };
        }),
      );
      SetFollowingUsers(users);
    });
  }, [TargetUid]);

  return (
    <div
      className="SidePopoveruCompartment"
      popover="auto"
      ref={FollowingPopoverRef}
      onToggle={(e) => {
        if (e.newState === "closed") onClose?.();
      }}
    >
      <div className="Insides">
        <div className="CompartmentTitle">Following List</div>
        <div className="CompartmentContent">
          {FollowingUsers.map((user, key) => (
            <FollowUserSmallCard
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

export default FollowingPopover;
