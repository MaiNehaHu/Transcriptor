import CharacterList from "@/components/characters/CharacterList";
import ScriptWapper from "@/components/editor/ScriptWapper";
import Header from "@/components/header/Header";

export const dynamic = "force-dynamic";

export default async function Home() {
	return (
		<div className="h-screen flex flex-col overflow-hidden w-full bg-white text-black relative">
			<Header />

			<div className="flex min-h-0 lg:flex-row flex-col flex-1 lg:gap-4 gap-2 p-2 lg:p-4 p-2 pt-0 bg-blue-200 dark:bg-black dark:text-white lg:overflow-y-none overflow-y-auto">
				<div className="lg:w-1/4 lg:min-h-0 md:min-[108px] min-h-[92px] bg-gray-100 dark:bg-[#1c1c1c] dark:text-white rounded-2xl lg:p-4 p-2">
					<CharacterList />
				</div>
				<div className="lg:w-3/4 lg:min-h-0 flex-1 overflow-y-auto bg-gray-100 dark:bg-[#1c1c1c] dark:text-white rounded-2xl lg:p-6 p-2 flex flex-col gap-2 items-center justify-center relative">
					<ScriptWapper />
				</div>
			</div>
		</div>
	);
}
