import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { ThreadInfo, Comment } from "../types";
import { Auth } from "aws-amplify";

const rootApiURL = process.env.REACT_APP_ROOT_API_URL;
export const threadInfoApi = createApi({
  reducerPath: "threadInfoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: rootApiURL,
    credentials: "include",
    prepareHeaders: async (headers) => {
      const currentSession = await Auth.currentSession();
      const accessToken = currentSession.getAccessToken()?.getJwtToken();
      if (accessToken) {
        console.log(`Setting the access token to ${accessToken}`);
        headers.set("authorization", "Bearer " + accessToken);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getAllAccessibleThreads: builder.query<ThreadInfo[], void>({
      query: () => `get-threads`,
    }),
    getThreadsForUrl: builder.query<ThreadInfo[], string>({
      query: (url: string) => `get-threads/${url}`,
    }),
    getComments: builder.query<Comment[], string>({
      query: (threadId: string) => `get-bookmark-data?threadId=${threadId}`,
    }),
  }),
});

export const {
  useGetAllAccessibleThreadsQuery,
  useGetThreadsForUrlQuery,
  useGetCommentsQuery,
} = threadInfoApi;
