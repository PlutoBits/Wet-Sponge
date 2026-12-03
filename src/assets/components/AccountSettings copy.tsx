import { useEffect, useRef, useState } from "react";
import { useUser } from "./AccountContext";
import AccountSettingsBox from "./AccountSettingsBox";
import ProfileCard from "./AccountSettingProfileCard";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { IoIosArrowBack } from "react-icons/io";
import OptionContainer from "./OptionContainer";
import {
  getPlainError,
  isUsernameTaken,
  UpdateDisplayName,
  UpdateEmail,
  UpdateUsername,
} from "@/Config/Functions";
import {
  EmailAuthProvider,
  onAuthStateChanged,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";
import { auth } from "@/Config/FirebaseConfig";
import { toast } from "react-toastify";
import { tabs } from "../types/Types.tsx";
import SettingNavBar from "@/assets/components/settingNavBar.tsx";

function AccountSettings({
  open,
  onClose,
}: {
  open: boolean;
  onClose?: () => void;
}) {
  const wasSignedIn = useRef(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const TabRef = useRef<(HTMLButtonElement | null)[]>([]);
  const NavTabRef = useRef<(HTMLButtonElement | null)[]>([]);

    const [CurrentPasswordIcon, setCurrentPasswordIcon] = useState(true);
    const [NewPasswordIcon, setNewPasswordIcon] = useState(true);
    const [RetryPasswordIcon, setRetryPasswordIcon] = useState(true);
  const { UserData, SetUserData } = useUser();
  const [Change, setChange] = useState("Profile");
  const [indicatorTop, setIndicatorTop] = useState(0);
  const [SiderType, setSiderType] = useState("none");
  const activeIndex = tabs.findIndex((tab) => tab.name === Change);
  const [NavBarOpen, setNavBarOpen] = useState(false);

  /* MenuCloser */
  const CloseMenu = () => {
    onClose?.();
    menuRef.current?.hidePopover();
  };
  /* popover effect */
  useEffect(() => {
    if (!menuRef.current) return;

    if (open) {
      menuRef.current.showPopover();
    } else {
      menuRef.current.hidePopover();
    }
  }, [open]);
  /* bar effect */
  useEffect(() => {
    const inlineBtn = TabRef.current[activeIndex];
    const navBtn = NavTabRef.current[activeIndex];
    const btn = inlineBtn?.offsetParent ? inlineBtn : navBtn;
    if (btn) {
      setIndicatorTop(btn.offsetTop);
    }
  }, [activeIndex, open]);
  /* sign out listener */
  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        wasSignedIn.current = true;
      } else if (wasSignedIn.current) {
        CloseMenu();
        toast.info("You've been signed out. Sign in again.");
      }
    });
  }, []);

  const PasswordForm = useForm<z.infer<typeof PasswordSchema>>({
    resolver: zodResolver(PasswordSchema),
    defaultValues: {
      currentPassword: "",
      NewPassword: "",
      NewPasswordRetry: "",
    },
  });

    const PasswordErrorCentral =
        PasswordForm.formState.errors.currentPassword?.message ||
        PasswordForm.formState.errors.NewPassword?.message ||
        PasswordForm.formState.errors.NewPasswordRetry?.message;
  const handleSavePassword = async (data: {
    currentPassword: string;
    NewPassword: string;
    NewPasswordRetry: string;
  }) => {
    if (data.NewPassword !== data.NewPasswordRetry) {
      PasswordForm.setError("NewPasswordRetry", {
        message: "The password is doesn't match",
      });
      return;
    }
    const user = auth.currentUser;
    if (!user || !user.email) return;
    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        data.currentPassword,
      );
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, data.NewPassword);
      setSiderType("none");
    } catch (error) {
      const message = getPlainError(error);
      if (message === "Wrong email or password or User doesn't exist.") {
        PasswordForm.setError("currentPassword", { message: "Wrong password" });
      } else {
        PasswordForm.setError("NewPassword", { message });
      }
      return;
    }
  };

  return (
    <>
      <div
        className="AccountSettings"
        id="AccountSettings"
        popover="manual"
        ref={menuRef}
      >
        <span>
          <SettingNavBar
            indicatorTop={indicatorTop}
            TabRef={TabRef}
            Change={Change}
            onCLick={setChange}
            open={NavBarOpen}
          />
          <div className="AccountSettingsContainer">
            <div className="AccountSettingsContainerLeft">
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
                    TabRef={NavTabRef}
                    onClick={() => setChange(tab.name)}
                  />
                ))}
              </span>
            </div>
            <div className="AccountSettingsContainerRight bigg">
              {Change == "Profile" ? (

              ) : (
                <p></p>
              )}
            </div>
          </div>
        </span>
      </div>
    </>
  );
}

export default AccountSettings;
