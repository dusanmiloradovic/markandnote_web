import {
  SlDialog,
  SlButton,
  SlIcon,
  SlAlert,
} from "@shoelace-style/shoelace/dist/react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { removeThreadToShare } from "../slices/threadInfo";
import { useInviteUserMutation } from "../apis/threads";
import { useEffect } from "react";

export default function InviteDialog() {
  const threadToShare = useSelector(
    (state: RootState) => state.threadInfo.threadToShare
  );

  const dispatch = useDispatch();

  const [invite, { data: invitedUserId, isLoading, error, reset }] =
    useInviteUserMutation();

  const successMessage = "The invitation link is copied to clipboard";
  // TODO for sending email, the message will be different

  useEffect(() => {
    if (invitedUserId) {
      const inviteUrl = `${process.env.REACT_APP_APPLICATION_ROOT}/invite/${invitedUserId}`; //temporary use has access to only that thread , no need to specify it
      navigator.clipboard.writeText(inviteUrl).then((_) => {
        console.log("Invited user copied to clipboard, check");
        // closeDialog();
      });
    }
  }, [invitedUserId]);

  function closeDialog() {
    reset();
    dispatch(removeThreadToShare());
  }

  async function getInviteLink() {
    if (!threadToShare) {
      return;
    }
    try {
      await invite({
        threadId: threadToShare.threadId,
        url: threadToShare.siteurl,
      });
    } catch (error: any) {
      console.error("Error when sharing the invite link");
    }
  }

  return (
    <SlDialog
      open={!!threadToShare}
      label={"Share the discussion"}
      onSlHide={closeDialog}
    >
      Copy the link or send an email
      {!invitedUserId && !error && (
        <>
          <SlButton
            slot="footer"
            variant="primary"
            onClick={getInviteLink}
            loading={isLoading}
          >
            Copy Link
          </SlButton>
          <SlButton
            slot="footer"
            variant="primary"
            onClick={closeDialog}
            disabled={isLoading}
          >
            Send Email
          </SlButton>
        </>
      )}
      <SlButton slot="footer" onClick={closeDialog} disabled={isLoading}>
        Close
      </SlButton>
      <div className={"alertMessages"}>
        <SlAlert variant={"success"} open={!!invitedUserId}>
          <SlIcon slot={"icon"} name={"check2-circle"} />
          <strong>{successMessage}</strong>
        </SlAlert>
        <SlAlert variant={"danger"} open={!!error}>
          <SlIcon slot="icon" name="exclamation-octagon" />
          <strong>{"System error, please try later"}</strong>
        </SlAlert>
      </div>
    </SlDialog>
  );
}
