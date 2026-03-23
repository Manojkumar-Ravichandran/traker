// redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import entryReducer from "./slices/entrySlice";

export const store = configureStore({
  reducer: {
    entries: entryReducer,
  },
});