import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	content: {
		type: "doc",
		content: [
			{
				type: "paragraph",
			},
		],
	},
	selectedCharacterName: "",
};

const editorSlice = createSlice({
	name: "editor",
	initialState,
	reducers: {
		setContent: (state, action) => {
			state.content = action.payload;
		},

		setSelectedCharacter: (state, action) => {
			state.selectedCharacterName = action.payload;
		},

		clearSelectedCharacter: (state) => {
			state.selectedCharacterName = "";
		},
	},
});

export const { setContent, setSelectedCharacter, clearSelectedCharacter } =
	editorSlice.actions;

export default editorSlice.reducer;
