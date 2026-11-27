import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	script: null,
	loadingScript: false,
	failedScriptFetching: false,
};

const scriptSlice = createSlice({
	name: "script",
	initialState,
	reducers: {
		setActiveScript: (state, action) => {
			state.script = action.payload;
		},

		setScriptLoading: (state, action) => {
			state.loadingScript = action.payload;
		},

		setScriptFetchFailed: (state, action) => {
			state.failedScriptFetching = action.payload;
		},
		// deselect script -> for later
	},
});

export const { setActiveScript, setScriptLoading, setScriptFetchFailed } =
	scriptSlice.actions;

export default scriptSlice.reducer;
