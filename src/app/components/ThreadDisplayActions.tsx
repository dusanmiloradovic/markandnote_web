import { Tooltip, Button, CircularProgress } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import LaunchIcon from "@mui/icons-material/Launch";
import ShareIcon from "@mui/icons-material/Share";
import TextsmsIcon from "@mui/icons-material/Textsms";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import DisabledByDefaultIcon from "@mui/icons-material/DisabledByDefault";
import { setCurrentThread, setThreadToShare } from "../slices/threadInfo";
import { useDispatch } from "react-redux";
import { ChosenThread, ThreadInfoDisplayWithAccept } from "../types";
import {
  useAcceptOrRejectInvitationMutation,
  useLazyGetOneThreadQuery,
  useRemoveThreadMutation,
} from "../apis/threads";
import { useEffect } from "react";
import {
  sendChosenThreadToExtension,
  sendThreadDeletedToExtension,
} from "../utils/extensionComunication";

// Using MUI icon components directly
export default function ThreadDisplayActions({
  threadInfo,
}: {
  threadInfo: ThreadInfoDisplayWithAccept;
}) {
  const dispatch = useDispatch();
  const [trigger, result] = useLazyGetOneThreadQuery();

  // const currentUser = useSelector(
  //   (state: RootState) => state.threadInfo.currentUserName
  // );
  const [
    acceptOrReject,
    { data: acceptOrRejectConfirmation, isLoading, isSuccess, error, reset },
  ] = useAcceptOrRejectInvitationMutation();

  const [
    removeThread,
    { isLoading: removeThreadIsLoading, isSuccess: removeThreadSuccess },
  ] = useRemoveThreadMutation();

  async function clickTrigger() {
    await trigger(threadInfo.threadId, false);
  }

  useEffect(() => {
    if (isSuccess) {
      const applicationRoot = `${process.env.REACT_APP_APPLICATION_ROOT}/`;
      window.location.href = applicationRoot!;
    }
  }, [isSuccess]);

  useEffect(() => {
    if (removeThreadSuccess) {
      const timeoutPromise = new Promise((resolve) => {
        setTimeout(resolve, 200, true); //if for some reason the extension doesn't call back, don't block the user
      });
      Promise.race([timeoutPromise, sendThreadDeletedToExtension(threadInfo)])
        .then(() => {
          console.log("Successfully remove thread from extension");
        })
        .catch((err: any) => {
          console.error("Error when removing the thread from extension", err);
        });
    }
  }, [removeThreadSuccess]);

  useEffect(() => {
    // this is the result of trigger (click on open the site from the menu), and it contains the url to open the site
    const data = result?.data;
    if (data?.siteurl) {
      let chosenThread: ChosenThread = {
        url: data.siteurl,
        threadInfo,
      };
      const timeoutPromise = new Promise((resolve) => {
        setTimeout(resolve, 200, true); //if for some reason the extension doesn't call back, don't block the user
      });
      Promise.race([timeoutPromise, sendChosenThreadToExtension(chosenThread)])
        .then(() => {
          window.open(data.siteurl, "_true");
        })
        .catch((err) => {
          console.error(
            "Sending the chosen thread to extension failed with ",
            err,
          );
        });
    }
  }, [result]);
  if (isLoading || removeThreadIsLoading || result.isLoading) {
    return (
      <div className={"threadDisplayAction"}>
        <CircularProgress />
      </div>
    );
  }
  return (
    <div className={"threadDisplayAction"}>
      {threadInfo.showAccept ? (
        <>
          <Tooltip title="Accept">
            <Button
              variant="text"
              size="large"
              onClick={() =>
                acceptOrReject({
                  invitedUser: threadInfo.invitedUser,
                  threadId: threadInfo.threadId,
                  accept: true,
                })
              }
            >
              <CheckBoxIcon />
            </Button>
          </Tooltip>
          <Tooltip title="Decline">
            <Button
              variant="text"
              size="large"
              onClick={() =>
                acceptOrReject({
                  invitedUser: threadInfo.invitedUser,
                  threadId: threadInfo.threadId,
                  accept: false,
                })
              }
            >
              <DisabledByDefaultIcon />
            </Button>
          </Tooltip>
          <Tooltip title="Visit the page">
            <Button
              variant="text"
              size="large"
              onClick={() => clickTrigger()}
            >
              <LaunchIcon />
            </Button>
          </Tooltip>
        </>
      ) : (
        <>
          <Tooltip title="Read the discussion">
            <Button
              variant="text"
              size="large"
              onClick={() => dispatch(setCurrentThread(threadInfo))}
            >
              <TextsmsIcon />
            </Button>
          </Tooltip>
          {(threadInfo.threadId.endsWith("_public") || threadInfo.isOwner) && (
            <Tooltip title="Share discussion">
              <Button
                variant="text"
                size="large"
                onClick={() => dispatch(setThreadToShare(threadInfo))}
              >
                <ShareIcon />
              </Button>
            </Tooltip>
          )}
          <Tooltip title="Visit the page">
            <Button
              variant="text"
              size="large"
              onClick={() => clickTrigger()}
            >
              <LaunchIcon />
            </Button>
          </Tooltip>
          <Tooltip title="Stop following the discussion">
            <Button
              variant="text"
              size="large"
              onClick={() => removeThread(threadInfo)}
            >
              <DeleteIcon />
            </Button>
          </Tooltip>
        </>
      )}
    </div>
  );
}
