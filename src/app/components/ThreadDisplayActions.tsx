import {
  SlIcon,
  SlTooltip,
  SlButton,
  SlSpinner,
} from "@shoelace-style/shoelace/dist/react";
import { setCurrentThread, setThreadToShare } from "../slices/threadInfo";
import { useDispatch } from "react-redux";
import { ThreadInfoWithAccept } from "../types";
import {
  useAcceptOrRejectInvitationMutation,
  useInviteUserMutation,
} from "../apis/threads";
import { useEffect } from "react";

const DELETE = "trash";
const VISIT = "box-arrow-up-right";
const SHARE = "share";
const COMMENTS = "journal-text";
const ACCEPT = "check2-square";
const REJECT = "x-square";

const applicationRoot = process.env.REACT_APP_APPLICATION_ROOT;
export default function ThreadDisplayActions({
  threadInfo,
}: {
  threadInfo: ThreadInfoWithAccept;
}) {
  const dispatch = useDispatch();

  const [
    acceptOrReject,
    { data: acceptOrRejectConfirmation, isLoading, isSuccess, error, reset },
  ] = useAcceptOrRejectInvitationMutation();

  useEffect(() => {
    if (isSuccess) {
      const applicationRoot = process.env.REACT_APP_APPLICATION_ROOT;
      window.location.href = applicationRoot!;
    }
  }, [isSuccess]);
  if (isLoading) {
    return (
      <div className={"threadDisplayAction"}>
        <SlSpinner />
      </div>
    );
  }
  return (
    <div className={"threadDisplayAction"}>
      {threadInfo.showAccept ? (
        <>
          <SlTooltip content={"Accept"}>
            <SlButton
              variant={"text"}
              size={"large"}
              onClick={() =>
                acceptOrReject({
                  invitedUser: threadInfo.invitedUser,
                  threadId: threadInfo.threadId,
                  accept: true,
                })
              }
            >
              <SlIcon name={ACCEPT} />
            </SlButton>
          </SlTooltip>
          <SlTooltip content={"Decline"}>
            <SlButton
              variant={"text"}
              size={"large"}
              onClick={() =>
                acceptOrReject({
                  invitedUser: threadInfo.invitedUser,
                  threadId: threadInfo.threadId,
                  accept: false,
                })
              }
            >
              <SlIcon name={REJECT} />
            </SlButton>
          </SlTooltip>
          <SlTooltip content={"Visit the page"}>
            <SlButton
              variant={"text"}
              size={"large"}
              onClick={() => window.open(threadInfo.siteurl, "_blank")}
            >
              <SlIcon name={VISIT} />
            </SlButton>
          </SlTooltip>
        </>
      ) : (
        <>
          <SlTooltip content={"Read the discussion"}>
            <SlButton
              variant={"text"}
              size={"large"}
              onClick={() => dispatch(setCurrentThread(threadInfo))}
            >
              <SlIcon name={COMMENTS} />
            </SlButton>
          </SlTooltip>
          <SlTooltip content={"Share discussion"}>
            <SlButton
              variant={"text"}
              size={"large"}
              onClick={() => dispatch(setThreadToShare(threadInfo))}
            >
              <SlIcon name={SHARE} />
            </SlButton>
          </SlTooltip>
          <SlTooltip content={"Visit the page"}>
            <SlButton
              variant={"text"}
              size={"large"}
              onClick={() => window.open(threadInfo.siteurl, "_blank")}
            >
              <SlIcon name={VISIT} />
            </SlButton>
          </SlTooltip>
          <SlTooltip content={"Stop following the discussion"}>
            <SlButton variant={"text"} size={"large"}>
              <SlIcon name={DELETE} />
            </SlButton>
          </SlTooltip>
        </>
      )}
    </div>
  );
}
