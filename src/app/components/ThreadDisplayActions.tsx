import {
  SlIcon,
  SlTooltip,
  SlButton,
} from "@shoelace-style/shoelace/dist/react";
import { setCurrentThread, setThreadToShare } from "../slices/threadInfo";
import { useDispatch } from "react-redux";
import { ThreadInfo } from "../types";

const DELETE = "trash";
const VISIT = "box-arrow-up-right";
const SHARE = "share";
const COMMENTS = "journal-text";

export default function ThreadDisplayActions({
  threadInfo,
}: {
  threadInfo: ThreadInfo;
}) {
  const dispatch = useDispatch();
  return (
    <div className={"threadDisplayAction"}>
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
    </div>
  );
}
