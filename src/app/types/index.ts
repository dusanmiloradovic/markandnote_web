type ISODateTime = string;
export interface ThreadInfo {
  siteurl: string;
  threadName: string;
  description?: string;
  started: ISODateTime;
  owner: string;
  ownerName: string;
  threadId: string;
  pageTitle: string;
  thumbnailKey?: string;
}

type CommentStatus =
  | "posted"
  | "pendingPost"
  | "deleted"
  | "pendingDeletion"
  | "pendingUpdate"
  | "ignored"
  | "pendingIgnore"
  | "userFlagged"
  | "pendingFlagUser"
  | null;

export interface SRange {
  start: number;
  end: number;
  selection: string;
}

export interface Comment {
  uid: string;
  threadId: string;
  user: string;
  displayname: string;
  comment: string;
  commentDate: string; //AWS Date
  flagged: boolean;
  highlighted: string;
  highligthedRange: SRange;
  status: CommentStatus;
}
