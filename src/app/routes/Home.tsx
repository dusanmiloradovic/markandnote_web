import {
  useGetAllAccessibleThreadsQuery,
  useGetAllThreadsInfiniteQuery,
} from "../apis/threads";
import ThreadDisplay from "../components/ThreadDisplay";
import { ThreadInfoDisplay } from "../types";
import { useOutletContext } from "react-router";

export default function Home() {
  const {
    data,
    isLoading,
    isSuccess,
    isError,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetAllThreadsInfiniteQuery();

  const threadData: ThreadInfoDisplay[] =
    data?.pages.map((page) => page.threads).flat() ?? [];

  return (
    <ThreadDisplay
      threads={threadData}
      error={error}
      isLoading={isLoading}
      isSuccess={isSuccess}
      isError={isError}
      showAccept={false}
      emptyText={"You have no discussions yet"}
      hasNextPage={hasNextPage}
      isFetchingNextPage={isFetchingNextPage}
      fetchNextPage={fetchNextPage}
    />
  );
}
