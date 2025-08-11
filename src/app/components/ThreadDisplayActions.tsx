import { CircularProgress, Drawer, IconButton, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import LaunchIcon from "@mui/icons-material/Launch";
import ShareIcon from "@mui/icons-material/Share";
import TextsmsIcon from "@mui/icons-material/Textsms";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import TagIcon from "@mui/icons-material/Tag";
import DisabledByDefaultIcon from "@mui/icons-material/DisabledByDefault";
import { setCurrentThread, setThreadToShare } from "../slices/threadInfo";
import { useDispatch } from "react-redux";
import { ChosenThread, ThreadInfoDisplayWithAccept } from "../types";
import {
  useAcceptOrRejectInvitationMutation,
  useLazyGetOneThreadQuery,
  useRemoveThreadMutation,
  useAddTagsMutation,
  useGetSubscriptionInfoQuery,
} from "../apis/threads";
import { useEffect, useState } from "react";
import {
  sendChosenThreadToExtension,
  sendThreadDeletedToExtension,
} from "../utils/extensionComunication";
import TagPicker from "./TagPicker";
import { generate } from "random-words";

// Using MUI icon components directly
export default function ThreadDisplayActions({
  threadInfo,
}: {
  threadInfo: ThreadInfoDisplayWithAccept;
}) {
  const dispatch = useDispatch();
  const [trigger, result] = useLazyGetOneThreadQuery();
  const [tagPickerDisplayed, setTagPickerDisplayed] = useState(false);
  const [existingTags, setExistingTags] = useState<string[]>(["java", "ts"]); //TODO get from backend
  const [
    addTags,
    { isLoading: addTagsIsLoading, isSuccess: addTagsIsSuccess },
  ] = useAddTagsMutation();
  const { data: userInfo } = useGetSubscriptionInfoQuery();

  const possible = userInfo?.tags ?? [];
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
      const applicationRoot = `${import.meta.env.VITE_APPLICATION_ROOT}/`;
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
    <>
      <div className={"threadDisplayAction"}>
        {threadInfo.showAccept ? (
          <>
            <Tooltip title="Accept">
              <IconButton
                size="small"
                onClick={() =>
                  acceptOrReject({
                    invitedUser: threadInfo.invitedUser,
                    threadId: threadInfo.threadId,
                    accept: true,
                  })
                }
                sx={{ color: "grey", "&:hover": { color: "inherit" } }}
              >
                <CheckBoxIcon fontSize={"small"} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Decline">
              <IconButton
                size="small"
                onClick={() =>
                  acceptOrReject({
                    invitedUser: threadInfo.invitedUser,
                    threadId: threadInfo.threadId,
                    accept: false,
                  })
                }
                sx={{ color: "grey", "&:hover": { color: "inherit" } }}
              >
                <DisabledByDefaultIcon fontSize={"small"} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Visit the page">
              <IconButton
                size="small"
                onClick={() => clickTrigger()}
                sx={{ color: "grey", "&:hover": { color: "inherit" } }}
              >
                <LaunchIcon fontSize={"small"} />
              </IconButton>
            </Tooltip>
          </>
        ) : (
          <>
            <Tooltip title="Read the discussion">
              <IconButton
                size="small"
                onClick={() => dispatch(setCurrentThread(threadInfo))}
                sx={{ color: "grey", "&:hover": { color: "inherit" } }}
              >
                <TextsmsIcon fontSize={"small"} />
              </IconButton>
            </Tooltip>
            {(threadInfo.threadId.endsWith("_public") ||
              threadInfo.isOwner) && (
              <Tooltip title="Share discussion">
                <IconButton
                  size="small"
                  onClick={() => dispatch(setThreadToShare(threadInfo))}
                >
                  <ShareIcon
                    fontSize={"small"}
                    sx={{ color: "grey", "&:hover": { color: "inherit" } }}
                  />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title="Visit the page">
              <IconButton size="small" onClick={() => clickTrigger()}>
                <LaunchIcon
                  fontSize={"small"}
                  sx={{ color: "grey", "&:hover": { color: "inherit" } }}
                />
              </IconButton>
            </Tooltip>
            <Tooltip title="Add tags">
              <IconButton
                size="small"
                onClick={() => setTagPickerDisplayed(true)}
              >
                <TagIcon
                  fontSize={"small"}
                  sx={{ color: "grey", "&:hover": { color: "inherit" } }}
                />
              </IconButton>
            </Tooltip>
            <Tooltip title="Stop following the discussion">
              <IconButton size="small" onClick={() => removeThread(threadInfo)}>
                <DeleteIcon
                  fontSize={"small"}
                  sx={{ color: "grey", "&:hover": { color: "inherit" } }}
                />
              </IconButton>
            </Tooltip>
          </>
        )}
      </div>
      <Drawer
        open={tagPickerDisplayed}
        anchor={"bottom"}
        onClose={() => setTagPickerDisplayed(false)}
      >
        <TagPicker
          fetchTags={async function (input: string): Promise<string[]> {
            if (!input || input.trim().length === 0) {
              return [];
            }
            return possible.filter((t) =>
              t.toLowerCase().includes(input.toLowerCase()),
            );
          }}
          onChosenTags={(tags: string[]) => {
            console.log("On chosen tags", threadInfo.threadId);
            addTags({ threadId: threadInfo.threadId, tags });
            setTagPickerDisplayed(false);
          }}
          close={() => setTagPickerDisplayed(false)}
          existingTags={existingTags}
          removeExistingTag={(tag) =>
            setExistingTags(existingTags.filter((t) => t !== tag))
          }
          tagsUploading={addTagsIsLoading}
        />
      </Drawer>
    </>
  );
}
