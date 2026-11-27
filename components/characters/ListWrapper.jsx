"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

import EditCharacterModal from "@/components/characters/modals/EditCharacterModal";
import AddCharacterModal from "@/components/characters/modals/AddCharacterModal";

import { setSelectedCharacter } from "@/store/slices/editorSlice";

const ListWrapper = ({ children }) => {
	const router = useRouter();
	const dispatch = useDispatch();
	const script = useSelector((state) => state.script.script);

	const [characterId, setCharacterId] = useState();
	const [isAddOpenModal, setIsAddOpenModal] = useState(false);

	function handleCharacterEdit(e) {
		const selectedId = e.target.closest("[data-character-id]")?.dataset
			.characterId;

		if (!selectedId) return;

		setCharacterId(selectedId);
	}

	function handleInsertNameIntoScript(e) {
		const selectedName = e.target.closest("[data-character-name]")?.dataset
			.characterName;

		if (!selectedName) return;

		//dispatch in editor
		dispatch(setSelectedCharacter(selectedName));
	}

	function closeEditCharacterModal() {
		setCharacterId(null);

		router.refresh();
	}

	function handleOpenAddCharacterModal() {
		setIsAddOpenModal(true);
	}

	function handleCloseAddCharacterModal() {
		setIsAddOpenModal(false);

		router.refresh();
	}

	return (
		script && (
			<div className="h-full min-h-0 flex lg:flex-col flex-row-reverse">
				<h2 className="w-full font-bold mb-4 lg:block hidden">
					Characters:
				</h2>

				<div
					className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto lg:overflow-x-none overflow-x-auto flex lg:flex-col flex-row gap-3 bg-white dark:bg-black dark:text-white lg:p-3 p-2 lg:pl-3 pl-0 rounded-tr-xl lg:rounded-tl-xl rounded-tl-none lg:rounded-br-none rounded-br-xl rounded-bl-none"
					onClick={handleInsertNameIntoScript}
					// insert the name
					// double click
					onDoubleClick={handleCharacterEdit}
				>
					{children}
				</div>

				<div className="lg:shrink-0 lg:min-w-full md:min-w-[150px] min-w-[130px] bg-white dark:bg-black md:p-3 p-2 rounded-tr-none lg:rounded-tl-none rounded-tl-xl lg:rounded-br-xl rounded-br-none rounded-bl-xl">
					<button
						type="button"
						onClick={handleOpenAddCharacterModal}
						className="md:text-base text-sm w-full cursor-pointer border-2 border-blue-600 text-blue-600 hover:bg-blue-600 dark:bg-[#04011c] dark:hover:bg-[#080142] hover:text-white dark:text-white transition rounded-xl px-4 py-2 text-center"
					>
						Create Character
					</button>
				</div>

				{isAddOpenModal && (
					<AddCharacterModal
						scriptId={script._id}
						closeModal={handleCloseAddCharacterModal}
					/>
				)}

				{characterId && (
					<EditCharacterModal
						characterId={characterId}
						scriptId={script._id}
						closeModal={closeEditCharacterModal}
					/>
				)}
			</div>
		)
	);
};

export default ListWrapper;
