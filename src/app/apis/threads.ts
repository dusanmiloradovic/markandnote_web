import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {ThreadInfo} from "../types";

const rootApiURL = process.env.REACT_APP_ROOT_API_URL;
export const threadInfoApi = createApi({
  reducerPath: 'threadInfoApi',
  baseQuery: fetchBaseQuery({baseUrl: rootApiURL, credentials: "include"}),
  endpoints: (builder) => ({
    getAllAccessibleThreads: builder.query<ThreadInfo[], void>({
      query: () => `get-threads`,
    }),
    getThreadsForUrl: builder.query<ThreadInfo[], string>({
      query: (url: string) => `get-threads/${url}`,
    }),
  }),
});

export const {useGetAllAccessibleThreadsQuery, useGetThreadsForUrlQuery} = threadInfoApi
