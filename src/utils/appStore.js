import { configureStore } from "@reduxjs/toolkit";
import navSliceReducer from "./navSlice";

const appStore = configureStore({
    reducer: {
        app: navSliceReducer
    }
})

export default appStore;