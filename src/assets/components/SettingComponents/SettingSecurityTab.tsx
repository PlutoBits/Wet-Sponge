import react, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { IoIosMenu } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { useUser } from "../AccountContext";
import * as z from "zod";
import OptionContainer from "../OptionContainer";
import { PasswordSchema, EmailSchema, DeleteUserSchema } from "#/Schema.tsx";
import { IoEyeOutline } from "react-icons/io5";
import { FaEyeSlash } from "react-icons/fa";
import { auth } from "#/Config/FirebaseConfig";
import { getPlainError, UpdateEmail } from "#/Config/Functions";
import {
  updatePassword,
  reauthenticateWithCredential,
  GoogleAuthProvider,
  reauthenticateWithPopup,
  deleteUser,
  EmailAuthProvider,
} from "firebase/auth";
import { doc, writeBatch } from "firebase/firestore";
import { db } from "#/Config/FirebaseConfig";
import { Button } from "@/components/ui/button";
import {
  MdDeleteOutline,
  MdOutlineMail,
  MdOutlinePassword,
} from "react-icons/md";
import { FaGoogle } from "react-icons/fa6";

function SettingSecurityTab({
  setNavBarOpen,
  NavBarOpen,
}: {
  NavBarOpen: boolean;
  setNavBarOpen: react.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [SiderType, setSiderType] = useState("none");
  const [CurrentPasswordIcon, setCurrentPasswordIcon] = useState(true);
  const [NewPasswordIcon, setNewPasswordIcon] = useState(true);
  const [RetryPasswordIcon, setRetryPasswordIcon] = useState(true);
  const [PasswordIcon, setPasswordIcon] = useState(true);
  const [DeletePasswordIcon, setDeletePasswordIcon] = useState(true);
  const [googleConfirmed, setGoogleConfirmed] = useState(false);
  const { UserData } = useUser();
  const Options = [
    {
      name: "Password",
      action: () => setSiderType("password"),
      type: "Password",
      icon: <MdOutlinePassword />,
    },
    {
      name: "Email",
      action: () => setSiderType("email"),
      type: UserData.email ?? "",
      icon: <MdOutlineMail />,
    },
    {
      name: "Delete",
      action: () => setSiderType("delete"),
      type: "Delete",
      icon: <MdDeleteOutline />,
    },
  ];
  const EmailForm = useForm<z.infer<typeof EmailSchema>>({
    resolver: zodResolver(EmailSchema),
    defaultValues: { Email: "", Password: "" },
  });
  const PasswordForm = useForm<z.infer<typeof PasswordSchema>>({
    resolver: zodResolver(PasswordSchema),
    defaultValues: {
      currentPassword: "",
      NewPassword: "",
      NewPasswordRetry: "",
    },
  });
  const DeleteUserForm = useForm<z.infer<typeof DeleteUserSchema>>({
    resolver: zodResolver(DeleteUserSchema),
    defaultValues: {
      CurrentPassword: "",
      Username: "",
    },
  });
  const PasswordErrorCentral =
    PasswordForm.formState.errors.currentPassword?.message ||
    PasswordForm.formState.errors.NewPassword?.message ||
    PasswordForm.formState.errors.NewPasswordRetry?.message;
  const EmailErrorCentral =
    EmailForm.formState.errors.Email?.message ||
    EmailForm.formState.errors.Password?.message;
  const DeleteErrorCentral =
    DeleteUserForm.formState.errors.CurrentPassword?.message ||
    DeleteUserForm.formState.errors.Username?.message;

  const handleSavePassword = async (data: {
    currentPassword: string;
    NewPassword: string;
    NewPasswordRetry: string;
  }) => {
    if (data.NewPassword !== data.NewPasswordRetry) {
      PasswordForm.setError("NewPasswordRetry", {
        message: "The password doesn't match",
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
  const handleDeleteAccount = async (data: {
    Username: string;
    CurrentPassword: string;
  }) => {
    if (data.Username.toLocaleLowerCase() !== UserData.username) {
      DeleteUserForm.setError("Username", {
        message:
          "to confirm deletion of your account please fill in your username.",
      });
      return;
    }
    const user = auth.currentUser;
    if (!user || !user.email) return;
    if (googleConfirmed) {
      const batch = writeBatch(db);
      batch.delete(doc(db, "User", user.uid));
      batch.delete(doc(db, "publicUserInfo", user.uid));
      batch.delete(doc(db, "watchList", user.uid));
      batch.delete(doc(db, "usernames", UserData.username));
      await batch.commit();
      await deleteUser(user);
    } else {
      const credential = EmailAuthProvider.credential(
        user.email,
        data.CurrentPassword,
      );
      try {
        const batch = writeBatch(db);
        await reauthenticateWithCredential(user, credential);
        batch.delete(doc(db, "User", user.uid));
        batch.delete(doc(db, "publicUserInfo", user.uid));
        batch.delete(doc(db, "watchList", user.uid));
        batch.delete(doc(db, "usernames", UserData.username));
        await batch.commit();
        await deleteUser(user);
      } catch (error) {
        console.error(error);
        DeleteUserForm.setError("CurrentPassword", {
          message: "There were some while deleting your account.",
        });
      }
    }
  };
  const ReAuthWithGoogle = async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      const provider = new GoogleAuthProvider();
      await reauthenticateWithPopup(auth.currentUser!, provider);
      setGoogleConfirmed(true);
    } catch (error) {
      console.error(error);
      DeleteUserForm.setError("CurrentPassword", {
        message: "There were some while problem confirming with google.",
      });
    }
  };

  return (
    <div className="ProfileContainer">
      <div
        className={`ProfileContainerLeft ${SiderType !== "none" ? "open" : undefined}`}
      >
        <div className="SettingsRightInfo">
          <button onClick={() => setNavBarOpen(!NavBarOpen)}>
            <IoIosMenu />
          </button>
          <span>
            <h1>Security</h1>
            <p>Manage your security settings of your account.</p>
          </span>
        </div>
        <div className="Linee Line" style={{ marginBottom: "5px" }}></div>
        <OptionContainer OptionMap={Options} />
      </div>
      <div
        className={`ProfileContainerRight ${SiderType !== "none" ? "open" : undefined}`}
      >
        <button onClick={() => setSiderType("none")} className="SiderTypeBack">
          <IoIosArrowBack />
        </button>
        <div className="ChangerContainer">
          <div className="ChangerContainer">
            <h1>
              {SiderType === "password"
                ? "Password"
                : SiderType === "email"
                  ? "Email"
                  : SiderType === "delete"
                    ? "Delete"
                    : "Unknown"}
            </h1>
            <p>
              {SiderType === "password"
                ? "Change your password"
                : SiderType === "email"
                  ? "Change your email"
                  : SiderType === "delete"
                    ? "You can delete your account here."
                    : "Unknown"}
            </p>
            {SiderType === "password" && (
              <form onSubmit={PasswordForm.handleSubmit(handleSavePassword)}>
                <Controller
                  name="currentPassword"
                  control={PasswordForm.control}
                  render={({ field }) => (
                    <span className={"PasswordInputWithIcon"}>
                      <input
                        {...field}
                        placeholder={"Current Password"}
                        type={CurrentPasswordIcon ? "password" : "text"}
                      />
                      <button
                        onClick={() =>
                          setCurrentPasswordIcon(!CurrentPasswordIcon)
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
                        type={NewPasswordIcon ? "password" : "text"}
                      />
                      <button
                        onClick={() => setNewPasswordIcon(!NewPasswordIcon)}
                        type="button"
                      >
                        {NewPasswordIcon ? <IoEyeOutline /> : <FaEyeSlash />}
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
                        type={RetryPasswordIcon ? "password" : "text"}
                      />
                      <button
                        onClick={() => setRetryPasswordIcon(!RetryPasswordIcon)}
                        type="button"
                      >
                        {RetryPasswordIcon ? <IoEyeOutline /> : <FaEyeSlash />}
                      </button>
                    </span>
                  )}
                />
                <p className="error">
                  {PasswordErrorCentral ===
                  "Wrong email or password or User doesn't exist."
                    ? "Wrong password"
                    : PasswordErrorCentral}
                </p>
                <button type="submit">Save</button>
              </form>
            )}
            {SiderType === "email" && (
              <form onSubmit={EmailForm.handleSubmit(handleSaveEmail)}>
                <Controller
                  name="Email"
                  control={EmailForm.control}
                  render={({ field }) => (
                    <>
                      <p>New Email</p>
                      <input {...field} placeholder={UserData.email} />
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
                          type={PasswordIcon ? "password" : "text"}
                        />
                        <button
                          onClick={() => setPasswordIcon(!PasswordIcon)}
                          type="button"
                        >
                          {PasswordIcon ? <IoEyeOutline /> : <FaEyeSlash />}
                        </button>
                      </span>
                    </>
                  )}
                />
                <p className="error">
                  {EmailErrorCentral ===
                  "Wrong email or password or User doesn't exist."
                    ? "Wrong password"
                    : EmailErrorCentral}
                </p>
                <button type="submit">Save</button>
              </form>
            )}
            {SiderType === "delete" && (
              <form onSubmit={DeleteUserForm.handleSubmit(handleDeleteAccount)}>
                <Controller
                  name="Username"
                  control={DeleteUserForm.control}
                  render={({ field }) => (
                    <>
                      <p>Your Username</p>
                      <input {...field} placeholder={"Username"} />
                    </>
                  )}
                />
                <Controller
                  name="CurrentPassword"
                  control={DeleteUserForm.control}
                  render={({ field }) => (
                    <>
                      <p>Current Password</p>
                      <span className={"PasswordInputWithIcon"}>
                        <input
                          {...field}
                          placeholder={"password"}
                          autoComplete="off"
                          type={DeletePasswordIcon ? "password" : "text"}
                        />
                        <button
                          onClick={() =>
                            setDeletePasswordIcon(!DeletePasswordIcon)
                          }
                          type="button"
                        >
                          {DeletePasswordIcon ? (
                            <IoEyeOutline />
                          ) : (
                            <FaEyeSlash />
                          )}
                        </button>
                      </span>
                      <div className="orBorder"></div>
                      <Button
                        className="SignInButton"
                        style={{
                          fontFamily: "Alexandria",
                          background: "transparent",
                          color: "var(--text)",
                          fontWeight: "400",
                          padding: "5px 0",
                        }}
                        type="button"
                        onClick={() => ReAuthWithGoogle()}
                      >
                        <FaGoogle />
                        Confirm With Google
                      </Button>
                    </>
                  )}
                />
                <p className="error">
                  {DeleteErrorCentral ===
                  "Wrong email or password or User doesn't exist."
                    ? "Wrong password"
                    : DeleteErrorCentral}
                </p>
                <button type="submit" className="delete">
                  Delete
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingSecurityTab;
