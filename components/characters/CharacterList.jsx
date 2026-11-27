"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import { getAllCharacters } from "@/services/characterService";
import Character from "@/components/characters/Character";
import ListWrapper from "@/components/characters/ListWrapper";
import CharactersSkeleton from "@/ui/skeleton/CharactersSkeleton";

import { setCharactersList } from "@/store/slices/charactersSlice";

const CharacterList = () => {
	const dispatch = useDispatch();
	const { script, loadingScript, failedScriptFetching } = useSelector(
		(state) => state.script,
	);
	const characters = useSelector((state) => state.charactersList);

	const [errorInFetching, setErrorInFetching] = useState(false);
	const [loadingCharacter, setLoadingStatus] = useState(false);

	useEffect(() => {
		async function fetchCharacters() {
			try {
				if (!script?._id) return;

				setLoadingStatus(true);
				setErrorInFetching(false);

				const charactersList = await getAllCharacters(script._id);

				dispatch(setCharactersList(charactersList.data));
			} catch (error) {
				setErrorInFetching(true);

				console.log("Error fetching characters: ", error);
			} finally {
				setLoadingStatus(false);
			}
		}

		fetchCharacters();
	}, [script?._id, dispatch]);

	if (loadingScript || (loadingCharacter && !failedScriptFetching))
		return <CharactersSkeleton />;

	if (failedScriptFetching || errorInFetching)
		return (
			<div className="h-full flex items-center justify-center">
				<p>Something Went Wrong!</p>
			</div>
		);

	return (
		characters.length > 0 && (
			<>
				<ListWrapper>
					{characters.map(({ name, role, _id }) => {
						return (
							<Character
								name={name}
								role={role}
								key={_id}
								id={_id}
							/>
						);
					})}
				</ListWrapper>
			</>
		)
	);
};

export default CharacterList;
