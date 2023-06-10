import { ThreadInfoWithAccept } from "../types";
import { SlCard } from "@shoelace-style/shoelace/dist/react";
import ThreadDisplayActions from "./ThreadDisplayActions";
import { PropsWithChildren } from "react";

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
  return (
    <>
      <SlCard className="card-overview">
        <img
          slot="image"
          src={
            threadInfo.thumbnailKey
              ? thumbnailRoot + threadInfo.thumbnailKey
              : "https://images.unsplash.com/photo-1559209172-0ff8f6d49ff7?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=80"
          }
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
