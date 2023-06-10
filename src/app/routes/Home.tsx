import { useGetAllAccessibleThreadsQuery } from "../apis/threads";
import ThreadDisplay from "../components/ThreadDisplay";

export default function Home() {
  const {
    data: threads,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetAllAccessibleThreadsQuery();
  return (
    <ThreadDisplay
      threads={threads}
      error={error}
      isLoading={isLoading}
      isSuccess={isSuccess}
      isError={isError}
      showAccept={false}
      emptyText={"You have no discussions yet"}
    />
  );
}
