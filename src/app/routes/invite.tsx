import { useGetInviteForATemporaryUserQuery } from "../apis/threads";
import { useParams } from "react-router";
import ThreadDisplay from "../components/ThreadDisplay";

export function Invite() {
  const { userId } = useParams();
  const _userId = userId!;
  const {
    data: threads,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetInviteForATemporaryUserQuery(_userId);

  if (!userId) {
    return <div>Nothing here, move along</div>;
  }
  return (
    <ThreadDisplay
      threads={threads}
      isLoading={isLoading}
      isSuccess={isSuccess}
      isError={isError}
      error={error}
      showAccept={true}
    />
  );
}
