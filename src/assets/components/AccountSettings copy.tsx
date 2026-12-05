import { useEffect, useRef, useState } from "react";
import { useUser } from "./AccountContext";
import AccountSettingsBox from "./AccountSettingsBox";
import ProfileCard from "./SettingComponents/AccountSettingProfileCard.tsx";
import {
  DisplayNameSchema,
  PasswordSchema,
  UsernameSchema,
  EmailSchema,
} from "@/Schema.tsx";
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
import { IoEyeOutline } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";
import { tabs } from "../types/Types.tsx";
import SettingNavBar from "@/assets/components/SettingComponents/settingNavBar.tsx";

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
  const { UserData, SetUserData } = useUser();
  const [Change, setChange] = useState("Profile");
  const [indicatorTop, setIndicatorTop] = useState(0);
  const [SiderType, setSiderType] = useState("none");
  const activeIndex = tabs.findIndex((tab) => tab.name === Change);
  const ProfileOptions = [
    {
      name: "Username",
      action: () => setSiderType("username"),
      type: UserData.username,
    },
    {
      name: "Display Name",
      action: () => setSiderType("displayname"),
      type: UserData.displayName,
    },
    {
      name: "Email",
      action: () => setSiderType("email"),
      type: UserData.email,
    },
    {
      name: "Password",
      action: () => setSiderType("Password"),
      type: UserData.email,
    },
  ];
  const [CurrentPasswordIcon, setCurrentPasswordIcon] = useState(true);
  const [NewPasswordIcon, setNewPasswordIcon] = useState(true);
  const [RetryPasswordIcon, setRetryPasswordIcon] = useState(true);
  const [PasswordIcon, setPasswordIcon] = useState(true);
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
  const UsernameForm = useForm<z.infer<typeof UsernameSchema>>({
    resolver: zodResolver(UsernameSchema),
    defaultValues: { Username: "" },
  });
  const EmailForm = useForm<z.infer<typeof EmailSchema>>({
    resolver: zodResolver(EmailSchema),
    defaultValues: { Email: "", Password: "" },
  });
  const DisplayNameForm = useForm<z.infer<typeof DisplayNameSchema>>({
    resolver: zodResolver(DisplayNameSchema),
    defaultValues: { DisplayName: "" },
  });

  const PasswordErrorCentral =
    PasswordForm.formState.errors.currentPassword?.message ||
    PasswordForm.formState.errors.NewPassword?.message ||
    PasswordForm.formState.errors.NewPasswordRetry?.message;
  const EmailErrorCentral =
    EmailForm.formState.errors.Email?.message ||
    EmailForm.formState.errors.Password?.message;
  const DisplayErrorCentral =
    DisplayNameForm.formState.errors.DisplayName?.message;
  const UsernameErrorCentral = UsernameForm.formState.errors.Username?.message;

  const handleSaveEmail = async (data: { Email: string; Password: string }) => {
    const user = auth.currentUser;
    if (!user || !user.email) return;
    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        data.Password,
      );
      await reauthenticateWithCredential(user, credential);
      await UpdateEmail(data.Email);
      EmailForm.setError("Email", {
        message: "check your new email to verify",
      });
    } catch (error) {
      EmailForm.setError("Email", { message: getPlainError(error) });
      return;
    }
  };
  const handleSaveUsername = async (data: { Username: string }) => {
    const user = auth.currentUser;
    if (!user) return;
    const name = data.Username.toLowerCase();
    if (await isUsernameTaken(name)) {
      UsernameForm.setError("Username", { message: "Username is taken" });
      return;
    }
    await UpdateUsername(name, user.uid);
    SetUserData((prev) => ({ ...prev, username: name }));
    setSiderType("none");
  };
  const handleSaveDisplayName = async (data: { DisplayName: string }) => {
    const user = auth.currentUser;
    if (!user) return;
    await UpdateDisplayName(data.DisplayName, user.uid);
    SetUserData((prev) => ({ ...prev, displayName: data.DisplayName }));
    setSiderType("none");
  };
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
                <>
                  <div className="ProfileContainer">
                    <div
                      className={`ProfileContainerLeft ${SiderType !== "none" ? "open" : undefined}`}
                    >
                      <div className="SettingsRightInfo">
                        <button onClick={() => setNavBarOpen(!NavBarOpen)}>
                          <IoIosMenu />
                        </button>
                        <span>
                          <h1>Profile</h1>
                          <p>
                            Manage your public profile and how you appear to
                            others.
                          </p>
                        </span>
                      </div>
                      <div className="Linee Line"></div>
                      <ProfileCard
                        className="big"
                        pen={true}
                        AccountData={{
                          username: UserData.username,
                          display: UserData.displayName,
                          Bio: UserData.Bio,
                        }}
                      />
                      <OptionContainer OptionMap={ProfileOptions} />
                    </div>
                    <div
                      className={`ProfileContainerRight ${SiderType !== "none" ? "open" : undefined}`}
                    >
                      <button
                        onClick={() => setSiderType("none")}
                        className="SiderTypeBack"
                      >
                        <IoIosArrowBack />
                      </button>
                      <div className="ChangerContainer">
                        <div className="ChangerContainer">
                          <h1>
                            {SiderType === "username"
                              ? "Change Username"
                              : SiderType === "displayname"
                                ? "Change DisplayName"
                                : SiderType === "email"
                                  ? "Change Email"
                                  : SiderType === "Password"
                                    ? "Password"
                                    : "UnknowProperties"}
                          </h1>
                          <p>
                            {SiderType === "username"
                              ? "Enter Your New Username"
                              : SiderType === "displayname"
                                ? "Change Your New DisplayName"
                                : SiderType === "email"
                                  ? "You will be logged out from every device after Updating email"
                                  : SiderType === "Password"
                                    ? "Change Your Password"
                                    : "UnknowProperties"}
                          </p>
                          {SiderType === "username" && (
                            <form
                              onSubmit={UsernameForm.handleSubmit(
                                handleSaveUsername,
                              )}
                            >
                              <Controller
                                name="Username"
                                control={UsernameForm.control}
                                render={({ field }) => (
                                  <input
                                    {...field}
                                    placeholder={UserData.username}
                                  />
                                )}
                              />
                              <p>{UsernameErrorCentral}</p>
                              <button type="submit">Save</button>
                            </form>
                          )}
                          {SiderType === "displayname" && (
                            <form
                              onSubmit={DisplayNameForm.handleSubmit(
                                handleSaveDisplayName,
                              )}
                            >
                              <Controller
                                name="DisplayName"
                                control={DisplayNameForm.control}
                                render={({ field }) => (
                                  <input
                                    {...field}
                                    placeholder={UserData.displayName}
                                  />
                                )}
                              />
                              {DisplayErrorCentral}
                              <button type="submit">Save</button>
                            </form>
                          )}
                          {SiderType === "Password" && (
                            <form
                              onSubmit={PasswordForm.handleSubmit(
                                handleSavePassword,
                              )}
                            >
                              <Controller
                                name="currentPassword"
                                control={PasswordForm.control}
                                render={({ field }) => (
                                  <span className={"PasswordInputWithIcon"}>
                                    <input
                                      {...field}
                                      placeholder={"Current Password"}
                                    />
                                    <button
                                      onClick={() =>
                                        setCurrentPasswordIcon(
                                          !CurrentPasswordIcon,
                                        )
                                      }
                                      type="button"
                                    >
                                      {CurrentPasswordIcon ? (
                                        <IoEyeOutline />
                                      ) : (
                                        <FaEyeSlash />
                                      )}
                                    </button>
                                  </span>
                                )}
                              />
                              <Controller
                                name="NewPassword"
                                control={PasswordForm.control}
                                render={({ field }) => (
                                  <span className={"PasswordInputWithIcon"}>
                                    <input
                                      {...field}
                                      placeholder={"New Password"}
                                      type={"password"}
                                    />
                                    <button
                                      onClick={() =>
                                        setNewPasswordIcon(!NewPasswordIcon)
                                      }
                                      type="button"
                                    >
                                      {NewPasswordIcon ? (
                                        <IoEyeOutline />
                                      ) : (
                                        <FaEyeSlash />
                                      )}
                                    </button>
                                  </span>
                                )}
                              />
                              <Controller
                                name="NewPasswordRetry"
                                control={PasswordForm.control}
                                render={({ field }) => (
                                  <span className={"PasswordInputWithIcon"}>
                                    <input
                                      {...field}
                                      placeholder={"Retype Password"}
                                      type={"password"}
                                    />
                                    <button
                                      onClick={() =>
                                        setRetryPasswordIcon(!RetryPasswordIcon)
                                      }
                                      type="button"
                                    >
                                      {RetryPasswordIcon ? (
                                        <IoEyeOutline />
                                      ) : (
                                        <FaEyeSlash />
                                      )}
                                    </button>
                                  </span>
                                )}
                              />
                              <p>
                                {PasswordErrorCentral ===
                                "Wrong email or password or User doesn't exist."
                                  ? "Wrong password"
                                  : PasswordErrorCentral}
                              </p>
                              <button type="submit">Save</button>
                            </form>
                          )}
                          {SiderType === "email" && (
                            <form
                              onSubmit={EmailForm.handleSubmit(handleSaveEmail)}
                            >
                              <Controller
                                name="Email"
                                control={EmailForm.control}
                                render={({ field }) => (
                                  <>
                                    <p>New Email</p>
                                    <input
                                      {...field}
                                      placeholder={UserData.email}
                                    />
                                  </>
                                )}
                              />
                              <Controller
                                name="Password"
                                control={EmailForm.control}
                                render={({ field }) => (
                                  <>
                                    <p>Current Password</p>
                                    <span className={"PasswordInputWithIcon"}>
                                      <input
                                        {...field}
                                        placeholder={"password"}
                                        autoComplete="new-password"
                                        type="password"
                                      />
                                      <button
                                        onClick={() =>
                                          setPasswordIcon(!PasswordIcon)
                                        }
                                        type="button"
                                      >
                                        {PasswordIcon ? (
                                          <IoEyeOutline />
                                        ) : (
                                          <FaEyeSlash />
                                        )}
                                      </button>
                                    </span>
                                  </>
                                )}
                              />
                              <p>
                                {EmailErrorCentral ===
                                "Wrong email or password or User doesn't exist."
                                  ? "Wrong password"
                                  : EmailErrorCentral}
                              </p>
                              <button type="submit">Save</button>
                            </form>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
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
