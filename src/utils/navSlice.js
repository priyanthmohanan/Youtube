import { createSlice } from "@reduxjs/toolkit";

const navSlice = createSlice({
    name: "app",
    initialState: {
        isNavOpen: window.innerWidth > 768 ? true : false
    },
    reducers: {
        toggleNav: (state) => {
            state.isNavOpen = !state.isNavOpen;
        },
        closeNav: (state) => {
            state.isNavOpen = false;
        },
        openNav: (state) => {
            state.isNavOpen = true;
        }
    }
})
export const { toggleNav, closeNav, openNav } = navSlice.actions;
export default navSlice.reducer