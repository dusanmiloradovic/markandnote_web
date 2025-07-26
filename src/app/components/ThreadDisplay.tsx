import { ThreadsDisplay } from "../types";
import InviteDialog from "./InviteDialog";
import SkeletonThreads from "./SkeletonThreads";
import { ThreadDisplayItem } from "./ThreadDisplayItem";
import { useOutletContext } from "react-router";
import { useEffect } from "react";
import { Card, CircularProgress } from "@mui/material";

export default ({
  threads,
  isLoading,
  showAccept,
  invitedUser,
  emptyText,
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}: ThreadsDisplay) => {
  const { scrollPercentage } = useOutletContext<{ scrollPercentage: number }>();
  //console.log("Scroll percentage????????????????", scrollPercentage);
  const shouldFetchNext =
    scrollPercentage > 90 && hasNextPage && !isFetchingNextPage;
  useEffect(() => {
    console.log("Fetching next page", shouldFetchNext);
    fetchNextPage?.();
  }, [shouldFetchNext, fetchNextPage]);
  if (isLoading) {
    return <SkeletonThreads />;
  }
  if (!threads) {
    return null;
  }

  if (threads.length === 0) {
    return <div className={"noResults"}>{emptyText}</div>;
  }
  return (
    <>
      <div className="areagridcontent">
        {threads.map((t) => {
          return (
            <ThreadDisplayItem
              {...t}
              showAccept={showAccept}
              invitedUser={invitedUser}
            />
          );
        })}
        {isFetchingNextPage && (
          <Card
            className="card-overview"
            sx={{ display: "flex", justifyContent: "center", padding: 2 }}
          >
            <CircularProgress />
          </Card>
        )}
      </div>
      <InviteDialog />
    </>
  );
};
