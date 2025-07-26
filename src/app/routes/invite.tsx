import { useGetInviteForATemporaryUserQuery } from "../apis/threads";
import { useParams } from "react-router";
import ThreadDisplay from "../components/ThreadDisplay";
import { Alert } from "@mui/material";
import ErrorIcon from "@mui/icons-material/Error";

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
    return null;
  }
  return (
    <>
      <ThreadDisplay
        threads={threads}
        isLoading={isLoading}
        isSuccess={isSuccess}
        isError={isError}
        error={error}
        invitedUser={_userId}
        showAccept={true}
        emptyText={"No invitation"}
      />
      {isError && (
        <Alert 
          severity="error"
          icon={<ErrorIcon />}
        >
          <strong>Your account has been deleted</strong>
          <br />
          We're very sorry to see you go!
        </Alert>
      )}
    </>
  );
}
