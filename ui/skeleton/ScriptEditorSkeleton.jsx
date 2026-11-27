import React from "react";

const ScriptEditorSkeleton = () => {
	return (
		<div className="flex items-center justify-center h-[100dvh] md:max-w-2/3 max-w-full w-full rounded-xl bg-white/50 dark:bg-black/50 dark:text-white border border-gray-300 dark:border-gray-800 p-4 [&_.ProseMirror]:outline-none [&_.ProseMirror:focus]:outline-non">
			<p>Loading...</p>
		</div>
	);
};

export default ScriptEditorSkeleton;
