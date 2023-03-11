import { ThreadInfo } from "../types";
import { useGetCommentsQuery } from "../apis/threads";
import { Comment } from "../types";

export function Comments(threadInfo: ThreadInfo) {
  const {
    data: comments,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetCommentsQuery(threadInfo.threadId);
  return (
    <div>
      {threadInfo.description}
      {comments?.map((c: Comment) => {
        return (
          <div>
            <div>{c.highlighted}</div>
            <div>{c.comment}</div>
            <div>{c.displayname}</div>
          </div>
        );
      })}
    </div>
  );
}
