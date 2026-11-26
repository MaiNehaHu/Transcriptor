import { useSelector } from "react-redux";
import CharacterButton from "./CharacterButton";

const CharacterButtonsList = () => {
	const charactersList = useSelector((state) => state.charactersList);

	return (
		<div className="w-full flex flex-row flex-wrap gap-2">
			{charactersList.length > 0 &&
				charactersList.map(({ name, _id }) => {
					return <CharacterButton name={name} key={_id} />;
				})}
		</div>
	);
};

export default CharacterButtonsList;
