import { SlDialog, SlButton } from "@shoelace-style/shoelace/dist/react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { removeThreadToShare } from "../slices/threadInfo";
import { useInviteUserMutation } from "../apis/threads";

export default function InviteDialog() {
  const threadToShare = useSelector(
    (state: RootState) => state.threadInfo.threadToShare
  );
  const dispatch = useDispatch();

  const [invite, { isLoading, error }] = useInviteUserMutation();

  function closeDialog() {
    dispatch(removeThreadToShare());
  }

  function getInviteLink(): void {
    invite({ threadId: threadToShare.threadId, url: threadToShare.url }).then(
      (rez) => {
        console.log("Sent invite");
        console.log(rez);
      }
    );
  }

  return (
    <SlDialog open={!!threadToShare} label={"Share the discussion"}>
      Copy the link or send an email
      <SlButton slot="footer" variant="primary" onClick={getInviteLink}>
        Copy Link
      </SlButton>
      <SlButton slot="footer" variant="primary" onClick={closeDialog}>
        Send Email
      </SlButton>
      <SlButton slot="footer" onClick={closeDialog}>
        Close
      </SlButton>
    </SlDialog>
  );
}
