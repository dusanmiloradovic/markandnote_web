import {ThreadInfo, ThreadInfoDisplay} from "../types";
import {useGetCommentsQuery, useLazyGetOneThreadQuery} from "../apis/threads";
import { Comment } from "../types";
import {
  SlIcon,
  SlSkeleton,
  SlButton,
} from "@shoelace-style/shoelace/dist/react";
import { removeCurrentThread } from "../slices/threadInfo";
import { useDispatch } from "react-redux";
import { sanitize } from "isomorphic-dompurify";
import React from "react";

function CommentsSkeleton() {
  return (
    <div className="comments-skeleton-paragraphs">
      <SlSkeleton effect={"sheen"} />
      <SlSkeleton effect={"sheen"} />
      <SlSkeleton effect={"sheen"} />
      <SlSkeleton effect={"sheen"} />
      <SlSkeleton effect={"sheen"} />
    </div>
  );
}

export function Comments(threadInfo: ThreadInfoDisplay) {
  const dispatch = useDispatch();
  const {
    data: comments,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetCommentsQuery(threadInfo.threadId);
  const r = useLazyGetOneThreadQuery(threadInfo.threadId);
  console.log(comments);
  return (
    <div className={"visibleComments"}>
      <div
        className="closeButton"
        onClick={() => dispatch(removeCurrentThread())}
      >
        <SlIcon name={"x-lg"} />
      </div>
      {isLoading ? (
        <div className={"inner-visible-comments"}>
          <CommentsSkeleton />
        </div>
      ) : (
        <div className={"inner-visible-comments"}>
          <div className={"threadDescription"}>{threadInfo.description}</div>

          {comments?.map((c: Comment) => {
            return (
              <>
                <div className={"threadHighlighted"}>
                  {c?.highligthedRange?.selection}
                </div>
                <div className={"oneComment"}>
                  <div
                    dangerouslySetInnerHTML={{ __html: sanitize(c.comment) }}
                  ></div>
                  <div className={"author"}>
                    <div>{c.displayname}</div>
                    <small className="thread-start">
                      {new Date(c.commentDate).toLocaleDateString()}
                    </small>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      )}
    </div>
  );
}
