// import React from "react";

const ModalWrapper = ({ children }) => {
	return (
		<div className="w-screen h-screen bg-black/50 flex flex-row justify-center p-8 fixed inset-0 top-0 right-0 z-10">
			<div className="max-w-2xl w-full h-fit bg-white bg-white dark:bg-[#1c1c1c] dark:text-white p-4 rounded-xl flex flex-col gap-4">
				{children}
			</div>
		</div>
	);
};

export default ModalWrapper;
