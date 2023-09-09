import { ThreadInfoWithAccept } from "../types";
import { SlCard } from "@shoelace-style/shoelace/dist/react";
import ThreadDisplayActions from "./ThreadDisplayActions";
import { PropsWithChildren, useState } from "react";
import penandpaper from "../../assets/penandpaper.jpg";

export function ThreadDisplayItem(threadInfo: ThreadInfoWithAccept) {
  const thumbnailRoot = process.env.REACT_APP_THUMBNAILS_ROOT;
  return (
    <ThreadDisplayItemHolder {...threadInfo}>
      <ThreadDisplayActions threadInfo={threadInfo} />
    </ThreadDisplayItemHolder>
  );
}

export function ThreadDisplayItemHolder(
  threadInfo: PropsWithChildren<ThreadInfoWithAccept>
) {
  const thumbnailRoot = process.env.REACT_APP_THUMBNAILS_ROOT;
  const [invalidImage, setInvalidImage] = useState(false);
  return (
    <>
      <SlCard className="card-overview">
        <img
          slot="image"
          src={
            threadInfo.thumbnailKey && !invalidImage
              ? thumbnailRoot + threadInfo.thumbnailKey
              : penandpaper
          }
          onError={() => setInvalidImage(true)}
          alt={threadInfo.description}
        />
        <strong>{threadInfo.threadName}</strong>
        <br />
        {threadInfo.description}
        <br />
        {threadInfo.pageTitle}
        <small className="thread-start">
          {new Date(threadInfo.started).toLocaleDateString()}
        </small>
        {threadInfo.showAccept && (
          <div className={"inviteText"}>{threadInfo.ownerName} invited you</div>
        )}
        <div slot="footer">{threadInfo.children}</div>
      </SlCard>
    </>
  );
}
