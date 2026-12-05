import ProfileCard from "@/assets/components/SettingComponents/AccountSettingProfileCard";
import AccountSettingsBox from "@/assets/components/AccountSettingsBox.tsx";
import { useUser } from "@/assets/components/AccountContext.tsx";
import { tabs } from "@/assets/types/Types.tsx";
import react from "react";
import * as React from "react";

function SettingNavBar({
  onCLick,
  Change,
  indicatorTop,
  TabRef,
  open,
}: {
  onCLick: react.Dispatch<React.SetStateAction<string>>;
  Change: string;
  indicatorTop: number;
  TabRef: react.RefObject<(HTMLButtonElement | null)[]>;
  open: boolean;
}) {
  const { UserData } = useUser();

  return (
    <div
      className="AccountSettingsContainerLeft SettingNavBar"
      style={open ? { left: 0 } : { left: `-220px` }}
    >
      <ProfileCard
        AccountData={{
          username: UserData.username,
          display: UserData.displayName,
          Bio: UserData.Bio,
        }}
      />
      <div className="Line"></div>
      <span>
        <div
          className="AccountSettingsActiveIndicator"
          style={{ top: indicatorTop }}
        />
        {tabs.map((tab, i) => (
          <AccountSettingsBox
            Conent={tab.name}
            ConentIcon={tab.icon}
            key={i}
            index={i}
            Change={Change}
            TabRef={TabRef}
            onClick={() => onCLick(tab.name)}
          />
        ))}
      </span>
    </div>
  );
}

export default SettingNavBar;
