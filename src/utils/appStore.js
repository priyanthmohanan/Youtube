import { configureStore } from "@reduxjs/toolkit";
import navSliceReducer from "./navSlice";
import searchSliceReducer from "./searchSlice";
import videoSliceReducer from "./videoSlice";

const appStore = configureStore({
  reducer: {
    app: navSliceReducer,
    search: searchSliceReducer,
    video: videoSliceReducer,
  },
});

export default appStore;
