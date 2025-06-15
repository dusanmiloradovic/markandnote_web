import { useGetAllAccessibleThreadsQuery } from "../apis/threads";
import ThreadDisplay from "../components/ThreadDisplay";

export default function Home() {
  const { data, isLoading, isSuccess, isError, error } =
    useGetAllAccessibleThreadsQuery();
  return (
    <ThreadDisplay
      threads={data?.threads}
      error={error}
      isLoading={isLoading}
      isSuccess={isSuccess}
      isError={isError}
      showAccept={false}
      emptyText={"You have no discussions yet"}
      next={data?.next}
    />
  );
}
