import { ThreadInfoDisplayWithAccept } from "../types";
import { Card, CardMedia, CardContent, CardActions } from "@mui/material";
import ThreadDisplayActions from "./ThreadDisplayActions";
import { PropsWithChildren, useState } from "react";
import penandpaper from "../../assets/penandpaper.jpg";

export function ThreadDisplayItem(threadInfo: ThreadInfoDisplayWithAccept) {
  const thumbnailRoot = process.env.REACT_APP_THUMBNAILS_ROOT;
  return (
    <ThreadDisplayItemHolder {...threadInfo}>
      <ThreadDisplayActions threadInfo={threadInfo} />
    </ThreadDisplayItemHolder>
  );
}

export function ThreadDisplayItemHolder(
  threadInfo: PropsWithChildren<ThreadInfoDisplayWithAccept>,
) {
  const thumbnailRoot = process.env.REACT_APP_THUMBNAILS_ROOT;
  const [invalidImage, setInvalidImage] = useState(false);
  return (
    <>
      <Card className="card-overview" sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {invalidImage ? (
          <CardMedia
            component="img"
            image={penandpaper}
            alt={threadInfo.pageTitle}
          />
        ) : (
          <CardMedia
            component="img"
            image={
              threadInfo.thumbnailKey
                ? thumbnailRoot + threadInfo.thumbnailKey
                : penandpaper
            }
            onError={(error) => {
              console.log("Image loading error", error);
              setInvalidImage(true);
            }}
            alt={threadInfo.pageTitle}
          />
        )}
        <CardContent sx={{ flexGrow: 1 }}>
          <div>
            <small>{threadInfo.pageTitle}</small>
          </div>
          <strong>{threadInfo.threadName}</strong>
          <small className="thread-start">
            {new Date(threadInfo.actionDate).toLocaleDateString()}
          </small>
          {threadInfo.showAccept && (
            <div className={"inviteText"}>
              {threadInfo.inviterDisplayName} invited you
            </div>
          )}
        </CardContent>
        <CardActions>
          {threadInfo.children}
        </CardActions>
      </Card>
    </>
  );
}
