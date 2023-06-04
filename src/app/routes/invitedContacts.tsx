import { useGetAllInvitesQuery, useGetInvitedQuery } from "../apis/threads";
import { ThreadWithInvite } from "../types";

export default function InvitedContacts() {
  const {
    data: threads,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetInvitedQuery();
  return (
    <div>
      {threads?.map((d: ThreadWithInvite) => {
        return (
          <>
            <div>{d.invitedUser.displayName}</div>
            <div>{d.invitedUser.userId}</div>
          </>
        );
      })}
      ;
    </div>
  );
}
