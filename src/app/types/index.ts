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
