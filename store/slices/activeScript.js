import { createSlice } from "@reduxjs/toolkit";

const initialState = null;

const scriptSlice = createSlice({
	name: "script",
	initialState,
	reducers: {
		setActiveScript: (state, action) => {
			return action.payload;
		},

		// deselect script -> for later
	},
});

export const { setActiveScript } = scriptSlice.actions;

export default scriptSlice.reducer;
