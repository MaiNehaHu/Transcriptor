"use client";

import { useState } from "react";

import { Provider } from "react-redux";
import { makeStore } from "./store";

const ReduxProvider = ({ children }) => {
	const [store] = useState(() => makeStore());

	return <Provider store={store}>{children}</Provider>;
};

export default ReduxProvider;
