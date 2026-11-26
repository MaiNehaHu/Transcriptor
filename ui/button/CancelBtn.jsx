import React from "react";

const CancelBtn = ({ children, handleClose }) => {
	return (
		<button
			type="button"
			className="px-6 py-2 cursor-pointer border border-gray-500 text-gray-500 dark:bg-gray-500 dark:text-white rounded-xl bg-white hover:bg-gray-500 dark:hover:bg-black hover:text-white translate-color transition"
			onClick={handleClose}
		>
			{children}
		</button>
	);
};

export default CancelBtn;
