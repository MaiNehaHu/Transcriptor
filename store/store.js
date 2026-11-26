import { configureStore } from "@reduxjs/toolkit";
import editorReducer from "../store/slices/editorSlice";
import scriptReducer from "../store/slices/activeScript";
import dictationScriptReducer from "../store/slices/dictationScript";
import charactersSlice from "../store/slices/charactersSlice";

export const makeStore = () => {
	return configureStore({
		reducer: {
			editor: editorReducer,
			script: scriptReducer,
			dictationScript: dictationScriptReducer,
			charactersList: charactersSlice,
		},
	});
};
