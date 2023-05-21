import { SlAlert, SlCard, SlIcon } from "@shoelace-style/shoelace/dist/react";
import { ThreadInfoWithAccept, ThreadsDisplay } from "../types";
import ThreadDisplayActions from "./ThreadDisplayActions";
import InviteDialog from "./InviteDialog";
import SkeletonThreads from "./SkeletonThreads";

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
        {threadInfo.showAccept && (
          <div className={"inviteText"}>{threadInfo.ownerName} invited you</div>
        )}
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
  showAccept,
  invitedUser,
}: ThreadsDisplay) => {
  if (isLoading) {
    return <SkeletonThreads />;
  }
  if (!threads) {
    return null;
  }

  return (
    <>
      <div className="areagridcontent">
        {threads.map((t) => {
          return (
            <ThreadDisplay
              {...t}
              showAccept={showAccept}
              invitedUser={invitedUser}
            />
          );
        })}
      </div>
      <InviteDialog />
    </>
  );
};
