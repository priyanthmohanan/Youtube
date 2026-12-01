import { createSlice } from "@reduxjs/toolkit";

const videoSlice = createSlice({
  name: "video",
  initialState: {
    selectedSuggestionVideo: null,
  },
  reducers: {
    addSelectedSuggestionVideo: (state, action) => {
      state.selectedSuggestionVideo = action.payload;
    },

    clearSelectedSuggestionVideo: (state) => {
      state.selectedSuggestionVideo = null;
    }
  }
});

export const { addSelectedSuggestionVideo, clearSelectedSuggestionVideo } = videoSlice.actions;
export default videoSlice.reducer;