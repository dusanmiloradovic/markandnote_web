import SlButton from "@shoelace-style/shoelace/dist/react/button";
import SlInput from "@shoelace-style/shoelace/dist/react/input";
import { useEffect, useState } from "react";
import SlAlert from "@shoelace-style/shoelace/dist/react/alert";
import SlIcon from "@shoelace-style/shoelace/dist/react/icon";
import { passwordStrength } from "check-password-strength";

interface NonClosableDialogProps {
  open: boolean;
  label: string;
}

function NonClosableDialog({
  open,
  label,
  children,
}: React.PropsWithChildren<NonClosableDialogProps>) {
  //only property change can close it, unlike shoelace
  if (!open) {
    return null;
  }
  return (
    <div className={"nd-wrapper"}>
      <div className={"nd-modal"}>
        <div className={"nd-title"}>
          <h3>{label}</h3>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function PasswordChanger({
  onClose,
  visible,
}: {
  onClose: () => void;
  visible: boolean;
}) {
  function handleRequestClose(event: any) {
    if (event.detail.source === "overlay") {
      event.preventDefault();
    }
    console.log("calling handleRequestClose close");
  }

  function handleSubmit(event: any) {
    console.log("Calling handle submit");
    event.preventDefault();
    alert("All fields are valid!");
  }

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [repeatNewPassword, setRepeatNewPassword] = useState("");
  const [dialogVisible, setDialogVisible] = useState(false);
  useEffect(() => {
    // only opens when dialogVisible = false, I prevent the property change from the parent component messing up the state
    if (visible === true && dialogVisible === false) {
      setDialogVisible(true);
    }
  }, [visible]);

  function _onClose() {
    console.log("Calling onClose");
    setOldPassword("");
    setNewPassword("");
    setRepeatNewPassword("");
    setDialogVisible(false);
    onClose();
  }

  const passwordsDontMatch = newPassword !== repeatNewPassword;

  const passwordStrengthBad =
    "" !== newPassword &&
    (passwordStrength(newPassword).id === 0 ||
      passwordStrength(newPassword).id === 1);

  const changePasswordDisabled =
    "" === newPassword || passwordsDontMatch || passwordStrengthBad;
  return (
    <NonClosableDialog label="Change password" open={dialogVisible}>
      <SlAlert
        variant={"danger"}
        open={passwordsDontMatch || passwordStrengthBad}
      >
        <SlIcon slot="icon" name="exclamation-octagon" />
        <strong>
          {"" === oldPassword
            ? "You forgot to enter the old password"
            : passwordsDontMatch
              ? "Passwords don't match"
              : "Weak password"}
        </strong>
      </SlAlert>
      <br />
      <form onSubmit={handleSubmit}>
        <SlInput
          type="password"
          placeholder="Old password"
          size="medium"
          password-toggle
          value={oldPassword}
          onSlChange={(ev) =>
            setOldPassword((ev?.target as HTMLInputElement).value)
          }
        />
        <br />
        <SlInput
          type="password"
          placeholder="New password"
          size="medium"
          password-toggle
          value={newPassword}
          onSlChange={(ev) =>
            setNewPassword((ev?.target as HTMLInputElement).value)
          }
        />
        <br />
        <SlInput
          type="password"
          placeholder="Repeat new password"
          size="medium"
          password-toggle
          value={repeatNewPassword}
          onSlChange={(ev) =>
            setRepeatNewPassword((ev?.target as HTMLInputElement).value)
          }
        />
        <br />
        <SlButton
          slot="footer"
          variant="primary"
          type={"submit"}
          disabled={changePasswordDisabled}
          style={{ marginRight: "5px" }}
        >
          Change password
        </SlButton>
        <SlButton onClick={() => _onClose()}>Close</SlButton>
      </form>
    </NonClosableDialog>
  );
}
