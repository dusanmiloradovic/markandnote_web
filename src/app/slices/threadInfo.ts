import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { ThreadInfo } from "../types";

export interface Threads {
  currentThread: ThreadInfo | undefined;
}

const initialState: Threads = {
  currentThread: undefined,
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
  },
});

// Action creators are generated for each case reducer function
export const { setCurrentThread, removeCurrentThread } = threadSlice.actions;

export default threadSlice.reducer;
