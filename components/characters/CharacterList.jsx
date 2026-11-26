"use client";

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import { getAllCharacters } from "@/services/characterService";
import Character from "@/components/characters/Character";
import ListWrapper from "@/components/characters/ListWrapper";

import { setCharactersList } from "@/store/slices/charactersSlice";

const CharacterList = () => {
	const dispatch = useDispatch();
	const script = useSelector((state) => state.script);
	const characters = useSelector((state) => state.charactersList);

	useEffect(() => {
		async function fetchCharacters() {
			try {
				if (!script) return;

				const charactersList = await getAllCharacters(script._id);

				dispatch(setCharactersList(charactersList.data));
			} catch (error) {
				console.log("Error fetching characters: ", error);
			}
		}

		fetchCharacters();
	}, [script, dispatch]);

	return (
		<>
			<ListWrapper>
				{characters.length > 0 &&
					characters.map(({ name, role, _id }) => {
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
	);
};

export default CharacterList;
