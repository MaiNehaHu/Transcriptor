import { CircleX } from "lucide-react";
import React from "react";

const ModalHeader = ({ children, closeModal }) => {
	return (
		<div className="flex flex-row justify-between">
			<p>{children}</p>

			<button
				type="button"
				onClick={closeModal}
				className="cursor-pointer"
			>
				<CircleX className="text-gray-500 dark:text-white" />
			</button>
		</div>
	);
};

export default ModalHeader;
