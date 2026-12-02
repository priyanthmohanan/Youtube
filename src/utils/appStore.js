import { configureStore } from "@reduxjs/toolkit";
import navSliceReducer from "./navSlice";
import searchSliceReducer from "./searchSlice";
import videoSliceReducer from "./videoSlice";
import chatSliceReducer from "./chatSlice";

const appStore = configureStore({
  reducer: {
    app: navSliceReducer,
    search: searchSliceReducer,
    video: videoSliceReducer,
    chat: chatSliceReducer,
  },
});

export default appStore;
