import { useGetAllAccessibleThreadsQuery } from "../apis/threads";

import {
  SlButton,
  SlCard,
  SlRating,
} from "@shoelace-style/shoelace/dist/react";
import { ThreadInfo, ThreadInfoWithAccept, ThreadsDisplay } from "../types";
import ThreadDisplayActions from "./ThreadDisplayActions";
import { useState } from "react";
import InviteDialog from "./InviteDialog";

const thumbnailRoot = process.env.REACT_APP_THUMBNAILS_ROOT;

function ThreadDisplay(threadInfo: ThreadInfoWithAccept) {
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
        <div slot="footer">
          <ThreadDisplayActions threadInfo={threadInfo} />
        </div>
      </SlCard>
    </>
  );
}

export default ({
  threads,
  isLoading,
  isError,
  error,
  showAccept,
}: ThreadsDisplay) => {
  if (isLoading) {
    return <div>Loading</div>;
  }
  if (isError) {
    return <div>Error:{error?.toString()}</div>;
  }
  if (!threads) {
    return null;
  }

  return (
    <>
      <div className="areagridcontent">
        {threads.map((t) => {
          return <ThreadDisplay {...t} showAccept={showAccept} />;
        })}
      </div>
      <InviteDialog />
    </>
  );
};
