import React from "react";

const CharactersSkeleton = () => {
	return (
		<>
			<div className="sm:flex hidden lg:flex-col flex-row gap-2">
				{Array.from({ length: 3 }).map((_, index) => {
					return (
						<div
							className="lg:w-full lg:min-w-full min-w-[150px] lg:min-h-[70px] min-h-[76px] lg:shrink-0  bg-blue-50 dark:bg-black/50 dark:text-white text-black md:py-3 py-2 md:px-4 px-3 rounded-md border border-transparent dark:border-black"
							key={index}
						></div>
					);
				})}

				<p className="my-auto text-center">Loading...</p>
			</div>

			<div className="min-h-[75px] flex flex-row items-center justify-center sm:hidden block">
				<p className="text-center">Loading...</p>
			</div>
		</>
	);
};

export default CharactersSkeleton;
