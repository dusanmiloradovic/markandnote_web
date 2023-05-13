import {
  useGetAllAccessibleThreadsQuery,
  useGetInviteForATemporaryUserQuery,
  useGetInvitesQuery,
} from "../apis/threads";
import { useParams } from "react-router";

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
}
