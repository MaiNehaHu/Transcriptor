import { setSelectedDictationCharacter } from "@/store/slices/dictationScript";
import { useDispatch } from "react-redux";

const CharacterButton = ({ name }) => {
	const dispatch = useDispatch();

	function handleNameSelectDictationScript() {
		//dispatch in editor
		dispatch(setSelectedDictationCharacter(name));
	}

	return (
		<button
			type="button"
			dictation-character-detail-name={name}
			onClick={handleNameSelectDictationScript}
			className="min-w-1/4 flex-1 px-3 py-2 rounded-xl border border-blue-300 hover:bg-blue-200 dark:hover:bg-[#080142] hover:border-blue-500 transition cursor-pointer"
		>
			<p>{name}</p>
		</button>
	);
};

export default CharacterButton;
