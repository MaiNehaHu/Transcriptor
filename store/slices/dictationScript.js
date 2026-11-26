import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	dictationContent: {
		type: "doc",
		content: [
			{
				type: "paragraph",
			},
		],
	},
	selectedName: "",
};

const dictationScriptSlice = createSlice({
	name: "dictationScript",
	initialState,
	reducers: {
		setDictationContent: (state, action) => {
			state.dictationContent = action.payload;
		},

		setSelectedDictationCharacter: (state, action) => {
			state.selectedName = action.payload;
		},

		clearSelectedDictationCharacter: (state) => {
			state.selectedName = "";
		},
	},
});

export const {
	setDictationContent,
	setSelectedDictationCharacter,
	clearSelectedDictationCharacter,
} = dictationScriptSlice.actions;

export default dictationScriptSlice.reducer;
