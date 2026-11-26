// import React from "react";

const Character = ({ name, role, id }) => {
	return (
		<div
			data-character-id={id}
			data-character-name={name}
			className="lg:w-full lg:min-w-full min-w-[150px] lg:shrink-0 bg-blue-200 dark:bg-[#04011c] dark:text-white text-black md:py-3 py-2 md:px-4 px-3 rounded-md border border-transparent dark:border-[#080142] hover:border-blue-600 transition cursor-pointer"
		>
			<p className="md:text-md text-base">{name}</p>
			<p className="md:text-sm text-xs">{role}</p>
		</div>
	);
};

export default Character;
