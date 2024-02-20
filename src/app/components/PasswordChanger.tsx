import SlButton from "@shoelace-style/shoelace/dist/react/button";
import SlDialog from "@shoelace-style/shoelace/dist/react/dialog";
import SlInput from "@shoelace-style/shoelace/dist/react/input";
import { useState } from "react";
import SlAlert from "@shoelace-style/shoelace/dist/react/alert";
import SlIcon from "@shoelace-style/shoelace/dist/react/icon";
import { passwordStrength } from "check-password-strength";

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
  function _onClose() {
    console.log("Calling onClose");
    setOldPassword("");
    setNewPassword("");
    setRepeatNewPassword("");
    onClose();
  }
  const passwordsDontMatch = newPassword !== repeatNewPassword;

  const passwordStrengthBad =
    "" !== newPassword &&
    (passwordStrength(newPassword).id === 0 ||
      passwordStrength(newPassword).id === 1);
  const passwordStrengthMedium =
    "" !== newPassword &&
    (passwordStrength(newPassword).id === 0 ||
      passwordStrength(newPassword).id === 2);
  const changePasswordDisabled =
    "" === newPassword || passwordsDontMatch || passwordStrengthBad;
  return (
    <SlDialog
      label="Change password"
      open={visible}
      onSlRequestClose={handleRequestClose}
      onSlAfterHide={_onClose}
    >
      <SlAlert
        variant={"danger"}
        open={passwordsDontMatch || passwordStrengthBad}
      >
        <SlIcon slot="icon" name="exclamation-octagon" />
        <strong>
          {passwordsDontMatch ? "Passwords don't match" : "Weak password"}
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
          autofocus={true}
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
        >
          Change password
        </SlButton>
      </form>
    </SlDialog>
  );
}
