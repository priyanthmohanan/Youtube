import { createSlice } from "@reduxjs/toolkit";
import { OFFSET_LIMIT } from "./constant";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [],
  },
  reducers: {
    addMessage: (state, action) => {    
      if (state.messages.length >= OFFSET_LIMIT) {
        state.messages.splice(OFFSET_LIMIT - 1, 1);
      } 
      state.messages.unshift(action.payload);
    }
  }
});

export const { addMessage } = chatSlice.actions;
export default chatSlice.reducer;