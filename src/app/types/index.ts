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

export type ThreadWithInvite = ThreadInfo & {
  sentDate: number;
  accepted: boolean;
  declined: boolean; //because in dynamodb accepted may not exist, meaning neither accepted or rejecetd
  invitedUser: {
    userId: string;
    displayName?: string;
  };
};

export interface Invite {
  url: string;
  threadId: string;
  message?: string;
  email?: string;
  invitedUser?: string;
}

export interface AcceptInvite {
  threadId: string;
  invitedUser: string;
  accept: boolean;
}
