import { useGetAllAccessibleThreadsQuery } from "../apis/threads";
import {
  SlButton,
  SlCard,
  SlRating,
} from "@shoelace-style/shoelace/dist/react";
import { ThreadInfo } from "../types";

const thumbnailRoot = process.env.REACT_APP_THUMBNAILS_ROOT;

function ThreadDisplay(threadInfo: ThreadInfo) {
  const css = `
  .card-overview {
    max-width: 300px;
  }

  .card-overview small {
    color: var(--sl-color-neutral-500);
  }

  .card-overview [slot="footer"] {
    display: flex; 
    justify-content: space-between; 
    align-items: center;
  }
`;
  return (
    <>
      <SlCard className="card-overview">
        <img
          slot="image"
          src={
            threadInfo.thumbnailKey
              ? thumbnailRoot + threadInfo.thumbnailKey
              : "https://images.unsplash.com/photo-1559209172-0ff8f6d49ff7?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=80"
          }
          alt={threadInfo.description}
        />
        <strong>{threadInfo.threadName}</strong>
        <br />
        {threadInfo.description}
        <br />
        {threadInfo.pageTitle}
        <small>
          {threadInfo.siteurl} {threadInfo.started}
        </small>
        <div slot="footer">
          <SlButton variant="primary" pill>
            More Info
          </SlButton>
          <SlRating></SlRating>
        </div>
      </SlCard>

      <style>{css}</style>
    </>
  );
}

export default () => {
  const {
    data: threads,
    isLoading,
    isSuccess,
    isError,
    error,
  } = useGetAllAccessibleThreadsQuery();
  if (isLoading) {
    return <div>Loading</div>;
  }
  if (isError) {
    return <div>Error:{error.toString()}</div>;
  }
  if (!threads) {
    return null;
  }

  return (
    <div className="areagridcontent">
      {threads.map((t) => {
        return <ThreadDisplay {...t} />;
        // return (
        //   <div>
        //     <div>{t.siteurl}</div>
        //     <div>{t.threadName}</div>
        //     <div>{t.description}</div>
        //   </div>
        // );
      })}
    </div>
  );
};
