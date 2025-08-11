import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { SerializedError } from "@reduxjs/toolkit";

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

export type ThreadInfoWithAccept = ThreadInfo & {
  showAccept?: boolean;
  invitedUser?: string;
};

export interface ThreadInfoDisplay {
  threadName: string;
  pageTitle: string; // compressed
  actionDate: number; // depending on the context, the date when the user accepted, we don't care when the thread was created
  threadId: string;
  thumbnailKey?: string;
  isOwner: boolean;
}

export interface ListOfThreadsResponse {
  threads: ThreadInfoDisplay[];
  next?: Record<string, any>; // Dynamo DB cursor
}

export type ThreadInfoDisplayWithAccept = ThreadInfoDisplay & {
  showAccept?: boolean;
  invitedUser?: string;
  invitedUserDisplayName?: string;
  inviter?: string;
  inviterDisplayName?: string;
  accepted?: boolean;
  declined?: boolean;
};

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

export interface SerializedTextFragment {
  selectedText: string; // in case there is no match we need to construct the selection by searching for the text
  startOffset?: number; // start offset of a text fragment
  endOffset?: number; // end offset of a text fragment
  nodePath?: number[]; // the path to the document fragment from the root of dom node
  fullNode: boolean; // if it is fullNode, disregard the start and end offset, serialize and deserialize full text node
  startNode: boolean;
  endNode: boolean;
  distanceFromStartNode?: number;
  distanceFromEndNode?: number;
  distanceFromStartNodeParent?: number; // if more than 2 paragraphs are selected, everything in middle needs to be fully selected
}

export type SelectedRange = SRange | SerializedTextFragment[][];

export interface Comment {
  uid: string;
  threadId: string;
  user: string;
  displayname: string;
  comment: string;
  commentDate: string; //AWS Date
  flagged: boolean;
  highlighted: string;
  highligthedRange: SelectedRange;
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
  invitedUser?: string; //invited user is the temporary user id we get when we create an invitation link
  accept: boolean;
}

export interface ChangePassword {
  oldPassword: string;
  newPassword: string;
}

export interface ThreadsDisplay {
  threads: ThreadInfoDisplay[] | undefined;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: FetchBaseQueryError | SerializedError | undefined;
  showAccept?: boolean;
  invitedUser?: string;
  emptyText: string;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  fetchNextPage?: () => void;
}

export interface Location {
  location: string;
}

export interface SubscriptionInfo {
  user: string;
  email: string;
  phone: string;
  displayName: string;
  createdOn: number;
  lastLoginOn: number;
  usertype: "freeTier" | "tier1" | "tier2" | "tier3";
  tierExpiresOn?: number;
  stripeId?: string;
  lastPayedUserStatus?: string;
  payedUserStatusExpiredOn?: number;
  lastPayedDate?: number;
  nextPayedDate?: number;
  tags?: string[];
}

export type UserInfo = {
  name?: string;
  jwt: string;
  sub: string;
  refreshToken: string;
};

export interface ChosenThread {
  // used to communicate with the extension
  // when the new user joined the thread, the extension still doesn't know about the discussions, so it needs to load the comments for this discussion
  url: string; // we need to match the url from the extension with the thread, if the user opens another url there should be no change
  threadInfo: ThreadInfoDisplay;
}
