import Title from "@/components/header/Title";

import { MicAudioLinesIcon } from "lucide-react";
const Header = () => {
	return (
		<nav className="w-full shrink-0 md:px-10 px-6 md:py-3 py-2 flex flex-row items-center justify-between bg-blue-200 dark:bg-black dark:text-white">
			{/* title of the script */}
			<Title />

			<h1 className="font-bold text-xl sm:block hidden py-2">
				Script Editor
			</h1>
			<div className="sm:hidden block">
				<MicAudioLinesIcon className="text-black dark:text-white my-2" />
			</div>
		</nav>
	);
};

export default Header;
