import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { ThreadInfo } from "../types";

export interface Threads {
  currentThread: ThreadInfo | undefined;
  threadToShare: ThreadInfo | undefined;
  currentUserName: string | undefined;
}

const initialState: Threads = {
  currentThread: undefined,
  threadToShare: undefined,
  currentUserName: undefined,
};

export const threadSlice = createSlice({
  name: "threads",
  initialState,
  reducers: {
    setCurrentThread: (state, action: PayloadAction<ThreadInfo>) => {
      state.currentThread = action.payload;
    },
    removeCurrentThread: (state) => {
      state.currentThread = undefined;
    },
    setThreadToShare: (state, action: PayloadAction<ThreadInfo>) => {
      state.threadToShare = action.payload;
    },
    removeThreadToShare: (state) => {
      state.threadToShare = undefined;
    },
    setCurrentUser: (state, action: PayloadAction<string>) => {
      state.currentUserName = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setCurrentThread,
  removeCurrentThread,
  setThreadToShare,
  removeThreadToShare,
  setCurrentUser,
} = threadSlice.actions;

export default threadSlice.reducer;
