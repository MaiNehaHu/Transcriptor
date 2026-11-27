import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const charactersSlice = createSlice({
	name: "characters",
	initialState,
	reducers: {
		setCharactersList: (state, action) => {
			return action.payload;
		},

		addToCharacterList: (state, action) => {
			state.push(action.payload);
		},

		removeFromCharacterList: (state, action) => {
			return state.filter((character) => character._id != action.payload);
		},

		editCharacterDetails: (state, action) => {
			const { _id, name, role } = action.payload;

			const characterIndex = state.findIndex((char) => char._id === _id);

			if (characterIndex !== -1) {
				state[characterIndex].name = name;
				state[characterIndex].role = role;
			}
		},
	},
});

export const {
	setCharactersList,
	addToCharacterList,
	removeFromCharacterList,
	editCharacterDetails,
} = charactersSlice.actions;

export default charactersSlice.reducer;
